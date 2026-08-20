import express from 'express';
import { getMenuItems, getFeaturedMenu, getMenuItemById } from '../controllers/menuController.js';

const router = express.Router();

router.get('/', getMenuItems);
router.get('/featured', getFeaturedMenu);
router.get('/:id', getMenuItemById);

export default router;
