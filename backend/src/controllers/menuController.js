import { isDbConnected } from '../config/database.js';
import { MenuItem } from '../models/MenuItem.js';
import { mockMenuItems } from '../data/mockDb.js';

export async function getMenuItems(req, res, next) {
  try {
    const { category, featured, search } = req.query;

    if (isDbConnected()) {
      const query = {};
      if (category && category !== 'All') query.category = category;
      if (featured !== undefined) query.featured = featured === 'true';
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ];
      }
      const items = await MenuItem.find(query);
      return res.status(200).json({ success: true, data: items, source: 'database' });
    }

    // In-memory fallback
    let items = [...mockMenuItems];
    if (category && category !== 'All') {
      items = items.filter(i => i.category === category);
    }
    if (featured !== undefined) {
      const isFeatured = featured === 'true';
      items = items.filter(i => i.featured === isFeatured);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
    }

    return res.status(200).json({ success: true, data: items, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}

export async function getFeaturedMenu(req, res, next) {
  try {
    if (isDbConnected()) {
      const items = await MenuItem.find({ featured: true });
      return res.status(200).json({ success: true, data: items, source: 'database' });
    }

    const items = mockMenuItems.filter(i => i.featured);
    return res.status(200).json({ success: true, data: items, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}

export async function getMenuItemById(req, res, next) {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const item = await MenuItem.findById(id);
      if (!item) {
        return res.status(404).json({ success: false, message: 'Menu item not found' });
      }
      return res.status(200).json({ success: true, data: item, source: 'database' });
    }

    const item = mockMenuItems.find(i => String(i.id) === String(id));
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    return res.status(200).json({ success: true, data: item, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}
