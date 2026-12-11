import jwt from 'jsonwebtoken';

export const COOKIE_NAME = 'gf_token';
const MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

export const signToken = (userId) =>
  jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

// When the frontend and API are on different domains (e.g. site.com and api.site-host.com),
// the browser only sends the cookie if it is SameSite=None and Secure.
// Set COOKIE_CROSS_SITE=true, or deploy with NODE_ENV=production, to use these settings.
const crossSite = process.env.COOKIE_CROSS_SITE === 'true' || process.env.NODE_ENV === 'production';

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: crossSite ? 'none' : 'lax',
  secure: crossSite,
  maxAge: MAX_AGE,
});

export const setAuthCookie = (res, userId) =>
  res.cookie(COOKIE_NAME, signToken(userId), cookieOptions());

export const clearAuthCookie = (res) =>
  res.clearCookie(COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });
