import jwt from 'jsonwebtoken';

export const COOKIE_NAME = 'gf_token';
const MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

export const signToken = (userId) =>
  jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: MAX_AGE,
});

export const setAuthCookie = (res, userId) =>
  res.cookie(COOKIE_NAME, signToken(userId), cookieOptions());

export const clearAuthCookie = (res) =>
  res.clearCookie(COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });
