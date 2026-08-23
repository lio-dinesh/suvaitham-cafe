import express from 'express';
import {
  createOrder,
  getOrderById,
  getOrderStatus,
  updateOrderStatus,
} from '../controllers/orderController.js';

const router = express.Router();

// Order creation & lookup routes
router.post('/', createOrder);
router.get('/:orderId', getOrderById);
router.get('/:orderId/status', getOrderStatus);
router.patch('/:orderId/status', updateOrderStatus);

export default router;
