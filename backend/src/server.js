import app from './app.js';
import { config } from './config/env.js';
import { connectDatabase } from './config/database.js';

async function startServer() {
  // Connect to database (gracefully falls back if unavailable)
  await connectDatabase();

  const server = app.listen(config.port, () => {
    console.log(`
☕ ======================================================
☕  L'AURA Cafe & Roastery API Server Started!
☕  Port:        http://localhost:${config.port}
☕  Health:      http://localhost:${config.port}/api/health
☕  Environment: ${config.nodeEnv}
☕ ======================================================
    `);
  });

  // Graceful shutdown handling
  const handleShutdown = () => {
    console.log('Shutting down API server gracefully...');
    server.close(() => {
      console.log('Server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', handleShutdown);
  process.on('SIGINT', handleShutdown);
}

startServer();
