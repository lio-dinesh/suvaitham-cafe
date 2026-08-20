import { isDbConnected } from '../config/database.js';

export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: isDbConnected() ? 'connected' : 'in-memory-fallback',
    service: "L'AURA Cafe REST API",
    version: '1.0.0'
  });
}
