import { Order, CreateOrderPayload, ApiResponse, OrderItem } from '../types';
import { menuData } from '../data/menuData';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const LOCAL_STORAGE_KEY = 'suvaitham_orders_db';

/**
 * Generate a unique, standard Suvaitham Order ID:
 * Format: SUV-YYYYMMDD-XXXXX (e.g., SUV-20260823-7F3K9)
 */
export function generateOrderId(): string {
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
 * Retrieves all locally saved orders from localStorage
 */
export function getLocalOrders(): Order[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Saves an order to local storage
 */
export function saveLocalOrder(order: Order): void {
  try {
    const orders = getLocalOrders();
    const existingIndex = orders.findIndex(o => o.orderId === order.orderId);
    if (existingIndex >= 0) {
      orders[existingIndex] = order;
    } else {
      orders.unshift(order);
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
  } catch (err) {
    console.warn('Failed to save order to localStorage:', err);
  }
}

export const orderService = {
  /**
   * Submits a new order to the backend, with seamless local demo fallback
   */
  async createOrder(
    payload: CreateOrderPayload,
    itemsDetail?: { menuItemId: string | number; name: string; quantity: number; price: number; image?: string }[]
  ): Promise<ApiResponse<Order>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.message || 'Server returned error placing order');
      }

      const json = await response.json();
      const orderData: Order = json.data || json;
      
      // Save local backup copy as well
      saveLocalOrder(orderData);

      return {
        success: true,
        data: orderData,
        source: 'database',
        message: 'Order created successfully!',
      };
    } catch {
      // Local Demo Mode Generation (Works 100% offline)
      const orderId = generateOrderId();
      const now = new Date().toISOString();

      // Resolve items and prices locally
      const orderItems: OrderItem[] = payload.items.map(pItem => {
        // First look in provided itemsDetail
        const provided = itemsDetail?.find(d => String(d.menuItemId) === String(pItem.menuItemId));
        if (provided) {
          return {
            menuItemId: pItem.menuItemId,
            name: provided.name,
            quantity: pItem.quantity,
            price: provided.price,
            subtotal: provided.price * pItem.quantity,
            image: provided.image,
          };
        }

        // Fallback to static menuData
        const found = menuData.find(m => String(m.id) === String(pItem.menuItemId));
        const price = found ? found.price : 50;
        const name = found ? found.name : `Item #${pItem.menuItemId}`;
        return {
          menuItemId: pItem.menuItemId,
          name,
          quantity: pItem.quantity,
          price,
          subtotal: price * pItem.quantity,
          image: found?.image,
        };
      });

      const subtotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
      const taxes = Math.round(subtotal * 0.05); // 5% GST
      const total = subtotal + taxes;

      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://suvaitham.com';
      const qrVerificationUrl = `${origin}/order/${orderId}`;

      const localOrder: Order = {
        orderId,
        customerName: payload.customerName.trim(),
        phone: payload.phone.trim(),
        email: payload.email?.trim() || undefined,
        orderType: payload.orderType,
        tableNumber: payload.orderType === 'DINE-IN' ? payload.tableNumber : undefined,
        items: orderItems,
        subtotal,
        taxes,
        total,
        specialInstructions: payload.specialInstructions?.trim() || undefined,
        status: 'PENDING',
        qrVerificationUrl,
        createdAt: now,
        updatedAt: now,
      };

      saveLocalOrder(localOrder);

      // Simulate network response latency
      await new Promise(resolve => setTimeout(resolve, 600));

      return {
        success: true,
        data: localOrder,
        source: 'mock-client',
        message: 'Order created in instant demo mode.',
      };
    }
  },

  /**
   * Fetches an order by Order ID
   */
  async getOrder(orderId: string): Promise<ApiResponse<Order>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(orderId)}`, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error('Order not found on server');
      }

      const json = await response.json();
      return {
        success: true,
        data: json.data || json,
        source: 'database',
      };
    } catch {
      // Look up in local storage
      const localOrders = getLocalOrders();
      const found = localOrders.find(
        o => o.orderId.toUpperCase() === orderId.trim().toUpperCase()
      );

      if (found) {
        return {
          success: true,
          data: found,
          source: 'in-memory-fallback',
        };
      }

      return {
        success: false,
        error: `Order with ID "${orderId}" could not be found.`,
      };
    }
  },

  /**
   * Fetches the current status of an order
   */
  async getOrderStatus(orderId: string): Promise<ApiResponse<{ orderId: string; status: Order['status'] }>> {
    const res = await this.getOrder(orderId);
    if (res.success && res.data) {
      return {
        success: true,
        data: {
          orderId: res.data.orderId,
          status: res.data.status,
        },
      };
    }
    return {
      success: false,
      error: res.error || 'Failed to retrieve order status',
    };
  },
};
