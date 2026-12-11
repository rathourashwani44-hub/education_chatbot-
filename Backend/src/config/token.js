
import jwt from 'jsonwebtoken';

export const COOKIE_NAME = 'gf_token';

const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

export const signToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing');
  }

  return jwt.sign(
    { sub: String(userId) },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

// Production frontend and backend are on different domains
const crossSite =
  process.env.NODE_ENV === 'production' ||
  process.env.COOKIE_CROSS_SITE === 'true';

const cookieOptions = () => ({
  httpOnly: true,
  secure: crossSite,
  sameSite: crossSite ? 'none' : 'lax',
  path: '/',
  maxAge: MAX_AGE
});

export const setAuthCookie = (res, userId) => {
  res.cookie(
    COOKIE_NAME,
    signToken(userId),
    cookieOptions()
  );
};

export const clearAuthCookie = (res) => {
  const { maxAge, ...options } = cookieOptions();

  res.clearCookie(COOKIE_NAME, options);
};
