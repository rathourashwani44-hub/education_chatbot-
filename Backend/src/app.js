
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import passport from 'passport';

import './config/passport.js';

import authRoutes from './routes/auth.js';
import paymentRoutes, {
  webhook,
  webhookParser
} from './routes/payment.js';

import chatRoutes from './routes/chat.js';
import learningRoutes from './routes/learning.js';

const app = express();

app.set('trust proxy', 1);

// Frontend URL configuration
const allowedOrigins = [
  'http://localhost:5173',
  'https://education-chatbot-ruddy.vercel.app'
];

// CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked: ${origin}`));
  },
  credentials: true
}));

app.use(helmet());

app.post('/api/payment/webhook', webhookParser, webhook);

// Common middleware
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(passport.initialize());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/learning', learningRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'AI Chatbot Backend is running!'
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'AI Chatbot API is working!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'Not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: 'Something went wrong'
  });
});

export default app;
