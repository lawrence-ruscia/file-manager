import express from 'express';
import 'dotenv/config';
import type { Request, Response, NextFunction } from 'express';

// Verify shared packages import works
import {} from '@file-manager/shared-contracts';
import {} from '@file-manager/shared-utils';
import {} from '@file-manager/data-access-db';

import { env, type ApiEnv } from './config/env';

const app = express();
const { PORT } = env as ApiEnv;

app.use(express.json());

// Health Check
app.get(['/', '/api/health'], (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Handle non-existing routes
app.use((req, res, next) => {
  const error = new Error(`Not Found – ${req.originalUrl}`);
  res.status(404);
  next(error);
});

// Global Error Handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  // Fallback to 500 status code if it wasn't set earlier
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message ?? 'An unexpected error occured on the server.',
    // Hide stack traces in production to protect system leaks
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
});

app.listen(PORT, (err) => {
  if (err) {
    console.error('Server Error: ', err);
  }
  console.log(`API Server running on http://localhost:${PORT}`);
});
