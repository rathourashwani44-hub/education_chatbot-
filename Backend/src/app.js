import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import './config/passport.js';
import authRoutes from './routes/auth.js';
import paymentRoutes, { webhook, webhookParser } from './routes/payment.js';
import chatRoutes from './routes/chat.js';
import learningRoutes from './routes/learning.js';

const { CLIENT_URL } = process.env;

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: CLIENT_URL, credentials: true }));


app.post('/api/payment/webhook', webhookParser, webhook);

app.use('/api/chat', cookieParser(), chatRoutes);

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(passport.initialize()); // no sessions – we use a JWT cookie

app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/learning', learningRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use((req, res) => res.status(404).json({ message: 'Not found' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});

export default app;
