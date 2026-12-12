import { Router } from 'express';
import bcrypt from 'bcryptjs';
import passport from 'passport';
import rateLimit from 'express-rate-limit';
import User from '../models/User.js';
import requireAuth from '../middleware/requireAuth.js';
import { setAuthCookie, clearAuthCookie } from '../config/token.js';
import { CLIENT_URL } from '../config/env.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts. Try again in a few minutes.' },
});

const emailOk = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// ---------- Email + password ----------
router.post('/register', limiter, async (req, res, next) => {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name?.trim()) return res.status(400).json({ field: 'name', message: 'Enter your name.' });
    if (!emailOk(email)) return res.status(400).json({ field: 'email', message: 'Enter a valid email address.' });
    if (typeof password !== 'string' || password.length < 8)
      return res.status(400).json({ field: 'password', message: 'Password must be at least 8 characters.' });

    const lower = email.toLowerCase();
    if (await User.findOne({ email: lower }))
      return res.status(409).json({ field: 'email', message: 'An account with this email already exists. Sign in instead.' });

    const user = await User.create({
      name: name.trim(),
      email: lower,
      password: await bcrypt.hash(password, 12),
    });
    setAuthCookie(res, user._id);
    res.status(201).json({ user: user.toSafe() });
  } catch (err) { next(err); }
});

router.post('/login', limiter, async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    if (!emailOk(email)) return res.status(400).json({ field: 'email', message: 'Enter a valid email address.' });
    if (typeof password !== 'string' || !password)
      return res.status(400).json({ field: 'password', message: 'Enter your password.' });

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    const ok = user?.password && (await bcrypt.compare(password, user.password));
    if (!ok) return res.status(401).json({ message: 'Email or password is incorrect.' });

    setAuthCookie(res, user._id);
    res.json({ user: user.toSafe() });
  } catch (err) { next(err); }
});

router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get('/me', requireAuth, (req, res) => res.json({ user: req.user.toSafe() }));

// ---------- OAuth (Google, GitHub, Facebook) ----------
const providers = {
  google: ['profile', 'email'],
  github: ['user:email'],
  facebook: ['email'],
};

for (const [name, scope] of Object.entries(providers)) {
  // Step 1: send the browser to the provider
  router.get(`/${name}`, (req, res, next) => {
    if (!passport._strategy(name)) return res.redirect(`${CLIENT_URL}/signin?error=${name}_not_configured`);
    passport.authenticate(name, { scope, session: false })(req, res, next);
  });

  // Step 2: provider redirects back here
  router.get(`/${name}/callback`, (req, res, next) => {
    passport.authenticate(name, { session: false }, (err, user) => {
      if (err?.code === 'no_email') return res.redirect(`${CLIENT_URL}/signin?error=no_email`);
      if (err || !user) {
        if (err) console.error(`${name} sign-in failed:`, err.message);
        return res.redirect(`${CLIENT_URL}/signin?error=oauth_failed`);
      }
      setAuthCookie(res, user._id);
      res.redirect(`${CLIENT_URL}/auth/callback`);
    })(req, res, next);
  });
}

export default router;
