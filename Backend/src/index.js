import mongoose from 'mongoose';

const { MONGO_URI, CLIENT_URL, JWT_SECRET } = process.env;

if (!MONGO_URI || !CLIENT_URL || !JWT_SECRET) {
  console.error('Missing MONGO_URI, CLIENT_URL or JWT_SECRET. Set them in Backend/.env (or your host dashboard).');
  process.exit(1);
}
if (!process.env.STRIPE_SECRET_KEY) console.warn('⚠ STRIPE_SECRET_KEY is not set: payments will not work.');
if (!process.env.GEMINI_API_KEY) console.warn('⚠ GEMINI_API_KEY is not set: AI chat will not work.');
if (!process.env.GOOGLE_CLIENT_ID) console.warn('ℹ GOOGLE_CLIENT_ID is not set: Google sign-in is disabled.');

// Log instead of crashing on stray async errors.
process.on('unhandledRejection', (err) => console.error('Unhandled rejection:', err));

// app.js reads env values at import time, so import it after the checks above.
const { default: app } = await import('./app.js');
const { PORT } = await import('./config/env.js');

mongoose.connection.on('error', (err) => console.error('MongoDB error:', err.message));
mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected. Retrying...'));

await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 15_000 });
console.log('MongoDB connected');

app.listen(PORT, () => console.log(`API running on port ${PORT}`));
