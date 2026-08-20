import { config } from '../config/env.js';

export function errorHandler(err, req, res, next) {
  console.error('Backend Error:', err);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'An unexpected server error occurred.',
    ...(config.nodeEnv === 'development' ? { stack: err.stack } : {}),
  });
}
