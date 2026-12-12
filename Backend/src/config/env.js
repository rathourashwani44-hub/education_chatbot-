// Single place for settings derived from environment variables.
// Import from here instead of reading process.env all over the codebase.

/**
 * Turns "example.com" into "https://example.com" and keeps "localhost" on http.
 * A missing scheme was breaking Stripe redirects and OAuth redirects in production.
 */
export function normalizeUrl(value) {
  const raw = String(value ?? '').trim().replace(/\/+$/, '');
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  const isLocal = /^(localhost|127\.0\.0\.1)(:|$)/i.test(raw);
  return `${isLocal ? 'http' : 'https'}://${raw}`;
}

export const NODE_ENV = process.env.NODE_ENV || 'development';
export const IS_PRODUCTION = NODE_ENV === 'production';
export const PORT = Number(process.env.PORT) || 5000;

export const CLIENT_URL = normalizeUrl(process.env.CLIENT_URL) || 'http://localhost:5173';
export const SERVER_URL = normalizeUrl(process.env.SERVER_URL) || `http://localhost:${PORT}`;

const originOf = (url) => {
  try {
    return new URL(url).origin;
  } catch {
    return '';
  }
};

/**
 * The frontend (Vercel) and the API (Render) live on different domains, so the login
 * cookie must be SameSite=None; Secure, otherwise browsers never send it and every
 * request looks signed-out (the /api/auth/me 401 loop). Local dev stays SameSite=Lax.
 * Override with COOKIE_CROSS_SITE=true|false if needed.
 */
const hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};
const explicitCrossSite = process.env.COOKIE_CROSS_SITE;
export const CROSS_SITE_COOKIES =
  explicitCrossSite !== undefined
    ? explicitCrossSite === 'true'
    : IS_PRODUCTION || (SERVER_URL.startsWith('https://') && hostOf(SERVER_URL) !== hostOf(CLIENT_URL));

/** Origins allowed to call the API with credentials. */
export const ALLOWED_ORIGINS = [
  ...new Set(
    [
      originOf(CLIENT_URL),
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      ...String(process.env.CORS_ORIGINS || '')
        .split(',')
        .map((o) => originOf(normalizeUrl(o))),
    ].filter(Boolean)
  ),
];
