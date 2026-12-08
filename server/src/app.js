import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import { getDatabaseStatus } from './config/db.js';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';
import adminRoutes from './routes/adminRoutes.js';
import authRoutes from './routes/authRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import learningRoutes from './routes/learningRoutes.js';

export const createApp = () => {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = new Set([
    ...env.clientUrl
      .split(',')
      .map((u) => u.trim().replace(/\/$/, ''))
      .filter(Boolean),
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ]);

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const normalized = origin.replace(/\/$/, '');
        if (allowedOrigins.has(normalized) || normalized.endsWith('.vercel.app')) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} not allowed by CORS`));
      },
      credentials: true
    })
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  if (env.nodeEnv !== 'test') {
    app.use(morgan('dev'));
  }

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 80,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: 'Too many authentication attempts. Please try again later.'
    }
  });

  app.get('/', (_req, res) => {
    res.json({
      success: true,
      service: 'SkillForge Online Course Platform API',
      health: '/api/health'
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      status: 'ok',
      service: 'SkillForge Online Course Platform API',
      database: getDatabaseStatus(),
      razorpayMode: env.razorpay.isLiveConfigured ? 'razorpay-test-live' : 'razorpay-sandbox',
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api/auth', authLimiter, authRoutes);
  app.use('/api/contact', authLimiter, contactRoutes);
  app.use('/api/courses', courseRoutes);
  app.use('/api', learningRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
