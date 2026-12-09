import mongoose from 'mongoose';

const { PORT = 5000, MONGO_URI, CLIENT_URL, JWT_SECRET } = process.env;
if (!MONGO_URI || !CLIENT_URL || !JWT_SECRET) {
  console.error('Missing MONGO_URI, CLIENT_URL or JWT_SECRET in server/.env');
  process.exit(1);
}
if (!process.env.STRIPE_SECRET_KEY) console.warn('⚠ STRIPE_SECRET_KEY is not set – payments will not work.');
if (!process.env.GEMINI_API_KEY) console.warn('⚠ GEMINI_API_KEY is not set – AI chat will not work.');

// app.js reads process.env at import time, so import it only after the checks above.
const { default: app } = await import('./app.js');

await mongoose.connect(MONGO_URI);
console.log('MongoDB connected');
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
