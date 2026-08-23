import { isDbConnected } from '../config/database.js';
import { Order } from '../models/Order.js';
import { MenuItem } from '../models/MenuItem.js';
import { mockMenuItems } from '../data/mockDb.js';
import { whatsappService } from '../services/whatsappService.js';
import { config } from '../config/env.js';

// In-memory mock storage for orders when MongoDB is offline
export const inMemoryOrders = [];

/**
 * Generate a unique Suvaitham Order ID:
 * Format: SUV-YYYYMMDD-XXXXX (e.g. SUV-20260823-7F3K9)
 */
function generateUniqueOrderId() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateStr = `${year}${month}${day}`;

  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomPart = '';
  for (let i = 0; i < 5; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return `SUV-${dateStr}-${randomPart}`;
}

/**
 * POST /api/orders
 * Validates payload, verifies item prices server-side, generates unique Order ID,
 * saves order, and dispatches WhatsApp notification.
 */
export async function createOrder(req, res, next) {
  try {
    const {
      customerName,
      phone,
      email,
      orderType,
      tableNumber,
      specialInstructions,
      items,
    } = req.body;

    // 1. Validation
    if (!customerName || typeof customerName !== 'string' || customerName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Customer name is required (minimum 2 characters).',
      });
    }

    if (!phone || typeof phone !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'A valid mobile number is required.',
      });
    }

    const cleanPhone = phone.replace(/[\s\-]/g, '');
    const indianPhoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;
    if (!indianPhoneRegex.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit Indian mobile number.',
      });
    }

    if (!orderType || !['DINE-IN', 'TAKEAWAY'].includes(orderType)) {
      return res.status(400).json({
        success: false,
        message: 'Order type must be either DINE-IN or TAKEAWAY.',
      });
    }

    if (orderType === 'DINE-IN' && (!tableNumber || !tableNumber.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Table number is required for Dine-In orders.',
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your order must contain at least one item.',
      });
    }

    // 2. Server-side authoritative price verification & calculation
    const processedItems = [];
    const dbConnected = isDbConnected();

    for (const orderItem of items) {
      const { menuItemId, quantity } = orderItem;
      const parsedQty = parseInt(quantity, 10);
      if (isNaN(parsedQty) || parsedQty <= 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid quantity for item: ${menuItemId}`,
        });
      }

      let menuItemDoc = null;
      if (dbConnected) {
        menuItemDoc = await MenuItem.findOne({
          $or: [{ _id: menuItemId }, { id: menuItemId }],
        });
      }

      if (!menuItemDoc) {
        menuItemDoc = mockMenuItems.find(
          m => String(m.id) === String(menuItemId) || String(m._id) === String(menuItemId)
        );
      }

      if (!menuItemDoc) {
        return res.status(400).json({
          success: false,
          message: `Menu item with ID "${menuItemId}" was not found or is unavailable.`,
        });
      }

      const itemPrice = menuItemDoc.price;
      const itemSubtotal = itemPrice * parsedQty;

      processedItems.push({
        menuItemId: String(menuItemId),
        name: menuItemDoc.name,
        quantity: parsedQty,
        price: itemPrice,
        subtotal: itemSubtotal,
        image: menuItemDoc.image,
      });
    }

    const subtotal = processedItems.reduce((sum, it) => sum + it.subtotal, 0);
    const taxes = Math.round(subtotal * 0.05); // 5% GST
    const total = subtotal + taxes;

    const orderId = generateUniqueOrderId();
    const qrVerificationUrl = `${config.clientUrl}/order/${orderId}`;

    const orderData = {
      orderId,
      customerName: customerName.trim(),
      phone: cleanPhone,
      email: email && typeof email === 'string' ? email.trim() : undefined,
      orderType,
      tableNumber: orderType === 'DINE-IN' ? tableNumber.trim() : undefined,
      items: processedItems,
      subtotal,
      taxes,
      total,
      specialInstructions: specialInstructions && typeof specialInstructions === 'string' 
        ? specialInstructions.trim() 
        : undefined,
      status: 'PENDING',
      qrVerificationUrl,
    };

    let createdOrder = null;

    if (dbConnected) {
      createdOrder = await Order.create(orderData);
    } else {
      createdOrder = {
        ...orderData,
        _id: `mock-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      inMemoryOrders.unshift(createdOrder);
    }

    // Trigger WhatsApp notification (Level 1 / 2)
    whatsappService.sendNewOrderNotification(createdOrder).catch(err => {
      console.warn('WhatsApp service background dispatch note:', err);
    });

    return res.status(201).json({
      success: true,
      data: createdOrder,
      message: 'Order created successfully! Show your QR code at the cafe.',
      source: dbConnected ? 'database' : 'in-memory-fallback',
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/orders/:orderId
 * Fetches an order by Order ID
 */
export async function getOrderById(req, res, next) {
  try {
    const { orderId } = req.params;
    const dbConnected = isDbConnected();

    if (dbConnected) {
      const order = await Order.findOne({
        orderId: { $regex: new RegExp(`^${orderId.trim()}$`, 'i') },
      });
      if (!order) {
        return res.status(404).json({
          success: false,
          message: `Order #${orderId} was not found.`,
        });
      }
      return res.status(200).json({
        success: true,
        data: order,
        source: 'database',
      });
    }

    // In-memory fallback search
    const found = inMemoryOrders.find(
      o => o.orderId.toUpperCase() === orderId.trim().toUpperCase()
    );

    if (!found) {
      return res.status(404).json({
        success: false,
        message: `Order #${orderId} was not found in memory store.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: found,
      source: 'in-memory-fallback',
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/orders/:orderId/status
 * Fetches the status of an order for fast verification
 */
export async function getOrderStatus(req, res, next) {
  try {
    const { orderId } = req.params;
    const dbConnected = isDbConnected();

    if (dbConnected) {
      const order = await Order.findOne(
        { orderId: { $regex: new RegExp(`^${orderId.trim()}$`, 'i') } },
        'orderId status orderType tableNumber total updatedAt'
      );
      if (!order) {
        return res.status(404).json({
          success: false,
          message: `Order #${orderId} was not found.`,
        });
      }
      return res.status(200).json({
        success: true,
        data: order,
      });
    }

    const found = inMemoryOrders.find(
      o => o.orderId.toUpperCase() === orderId.trim().toUpperCase()
    );

    if (!found) {
      return res.status(404).json({
        success: false,
        message: `Order #${orderId} was not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        orderId: found.orderId,
        status: found.status,
        orderType: found.orderType,
        tableNumber: found.tableNumber,
        total: found.total,
        updatedAt: found.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/orders/:orderId/status
 * Updates the status of an order
 */
export async function updateOrderStatus(req, res, next) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
      });
    }

    const dbConnected = isDbConnected();
    if (dbConnected) {
      const updated = await Order.findOneAndUpdate(
        { orderId: { $regex: new RegExp(`^${orderId.trim()}$`, 'i') } },
        { status },
        { new: true }
      );
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.status(200).json({ success: true, data: updated });
    }

    const found = inMemoryOrders.find(
      o => o.orderId.toUpperCase() === orderId.trim().toUpperCase()
    );

    if (!found) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    found.status = status;
    found.updatedAt = new Date().toISOString();
    return res.status(200).json({ success: true, data: found });
  } catch (error) {
    next(error);
  }
}
