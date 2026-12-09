// Use AFTER requireAuth:  router.get('/lessons', requireAuth, requirePremium, handler)
export default function requirePremium(req, res, next) {
  if (req.user?.isPremium) return next();
  res.status(402).json({ message: 'A premium plan is required for this content.', code: 'premium_required' });
}
