import { isDbConnected } from '../config/database.js';
import { GalleryItem } from '../models/GalleryItem.js';
import { mockGallery } from '../data/mockDb.js';

export async function getGalleryItems(req, res, next) {
  try {
    const { category } = req.query;

    if (isDbConnected()) {
      const query = (category && category !== 'All') ? { category } : {};
      const items = await GalleryItem.find(query);
      return res.status(200).json({ success: true, data: items, source: 'database' });
    }

    let items = [...mockGallery];
    if (category && category !== 'All') {
      items = items.filter(i => i.category === category);
    }
    return res.status(200).json({ success: true, data: items, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}
