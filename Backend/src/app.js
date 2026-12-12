import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import passport from 'passport';

import './config/passport.js';
import { ALLOWED_ORIGINS } from './config/env.js';

import authRoutes from './routes/auth.js';
import paymentRoutes, { webhook, webhookParser } from './routes/payment.js';
import chatRoutes from './routes/chat.js';
import learningRoutes from './routes/learning.js';

const app = express();

app.set('trust proxy', 1); // Render sits behind a proxy: needed for secure cookies and rate limiting by IP

app.use(
  cors({
    origin(origin, callback) {
      // No Origin header (curl, server-to-server) or an allowed site: accept. Anything else is refused
      // with a plain CORS refusal instead of crashing the request.
      callback(null, !origin || ALLOWED_ORIGINS.includes(origin));
    },
    credentials: true,
  })
);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

// Stripe needs the raw body to verify its signature, so this must come before express.json().
app.post('/api/payment/webhook', webhookParser, webhook);

// Small JSON for normal endpoints. The chat route parses its own (larger) body for pictures.
const smallJson = express.json({ limit: '100kb' });
app.use((req, res, next) => (req.path.startsWith('/api/chat') ? next() : smallJson(req, res, next)));
app.use(cookieParser());
app.use(passport.initialize());

app.get('/', (req, res) => res.json({ success: true, message: 'Education Chatbot Backend is running!' }));
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/learning', learningRoutes);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

// Error handler: keep the real status for client errors (413 too large, 400 bad JSON),
// and only hide details for genuine server errors.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') return res.status(413).json({ message: 'That message or file is too large.' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'The request body is not valid JSON.' });

  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Something went wrong. Please try again.' : err.message });
});

export default app;
