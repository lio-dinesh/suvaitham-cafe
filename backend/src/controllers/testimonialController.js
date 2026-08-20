import { isDbConnected } from '../config/database.js';
import { Testimonial } from '../models/Testimonial.js';
import { mockTestimonials } from '../data/mockDb.js';

export async function getTestimonials(req, res, next) {
  try {
    if (isDbConnected()) {
      const testimonials = await Testimonial.find({});
      return res.status(200).json({ success: true, data: testimonials, source: 'database' });
    }

    return res.status(200).json({ success: true, data: mockTestimonials, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}
