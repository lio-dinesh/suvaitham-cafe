import mongoose from 'mongoose';
import { config } from './env.js';

let isConnected = false;

export async function connectDatabase() {
  if (!config.mongoUri) {
    console.log('ℹ️  MongoDB URI not provided. Running backend in In-Memory / Mock Data mode.');
    return false;
  }

  try {
    const conn = await mongoose.connect(config.mongoUri, {
      serverSelectionTimeoutMS: 2500, // Quick timeout to prevent stalling
    });
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`⚠️  MongoDB connection failed (${error.message}). Gracefully falling back to in-memory mock data mode.`);
    isConnected = false;
    return false;
  }
}

export function isDbConnected() {
  return isConnected;
}
