import { isDbConnected } from '../config/database.js';
import { Service } from '../models/Service.js';
import { mockServices } from '../data/mockDb.js';

export async function getServices(req, res, next) {
  try {
    if (isDbConnected()) {
      const services = await Service.find({});
      return res.status(200).json({ success: true, data: services, source: 'database' });
    }

    return res.status(200).json({ success: true, data: mockServices, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}
