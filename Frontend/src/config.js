const trimSlash = (value) => (value || '').trim().replace(/\/+$/, '');

/** Base URL of the API. Set VITE_API_URL in Vercel (for example https://your-api.onrender.com). */
export const API_URL = trimSlash(import.meta.env.VITE_API_URL) || 'http://localhost:5000';

if (import.meta.env.PROD && !trimSlash(import.meta.env.VITE_API_URL)) {
  console.warn('VITE_API_URL is not set for this build, so the app will try to reach localhost.');
}

export const REQUIRE_LOGIN_FOR_HOME = true;
