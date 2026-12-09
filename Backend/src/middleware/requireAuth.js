import { COOKIE_NAME, verifyToken } from '../config/token.js';
import User from '../models/User.js';

export default async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return res.status(401).json({ message: 'Not signed in' });
  try {
    const { sub } = verifyToken(token);
    const user = await User.findById(sub);
    if (!user) return res.status(401).json({ message: 'Not signed in' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Session expired. Sign in again.' });
  }
}
