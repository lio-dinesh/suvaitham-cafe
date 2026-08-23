import { Order } from '../types';
import { formatCurrency } from '../utils/formatters';

export const CAFE_WHATSAPP_NUMBER = '918220356929';
export const CAFE_WHATSAPP_DISPLAY = '+91 82203 56929';

/**
 * Builds the verification URL for an order
 */
export function getOrderVerificationUrl(orderId: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/order/${orderId}`;
  }
  return `https://suvaitham.com/order/${orderId}`;
}

/**
 * Formats a clean, readable WhatsApp message according to Suvaitham Café standards
 */
export function formatWhatsAppOrderMessage(order: Order): string {
  const lines: string[] = [];

  lines.push('🔔 *NEW ORDER — SUVAITHAM CAFÉ & BAKERY*');
  lines.push('');
  lines.push('*Order ID:*');
  lines.push(order.orderId);
  lines.push('');
  lines.push('*Customer:*');
  lines.push(order.customerName);
  lines.push('');
  lines.push('*Mobile:*');
  lines.push(order.phone);
  lines.push('');
  lines.push('*Order Type:*');
  if (order.orderType === 'DINE-IN') {
    lines.push(`DINE-IN ${order.tableNumber ? `(Table: ${order.tableNumber})` : ''}`);
  } else {
    lines.push('TAKEAWAY (Pickup at counter)');
  }
  lines.push('');
  lines.push('*Items:*');
  lines.push('');

  order.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name} × ${item.quantity}`);
    lines.push(formatCurrency(item.subtotal || item.price * item.quantity));
    lines.push('');
  });

  lines.push('*Subtotal:*');
  lines.push(formatCurrency(order.subtotal));
  lines.push('');

  if (order.taxes > 0) {
    lines.push('*Taxes & Charges:*');
    lines.push(formatCurrency(order.taxes));
    lines.push('');
  }

  lines.push('*Total Amount:*');
  lines.push(formatCurrency(order.total));
  lines.push('');

  if (order.specialInstructions && order.specialInstructions.trim()) {
    lines.push('*Special Instructions:*');
    lines.push(order.specialInstructions.trim());
    lines.push('');
  }

  lines.push('*Order Status:*');
  lines.push(order.status || 'PENDING');
  lines.push('');

  const verificationUrl = order.qrVerificationUrl || getOrderVerificationUrl(order.orderId);
  lines.push('*QR Verification:*');
  lines.push(verificationUrl);

  return lines.join('\n');
}

/**
 * Creates the click-to-chat WhatsApp URL with encoded message
 */
export function getWhatsAppClickToChatUrl(order: Order, phone: string = CAFE_WHATSAPP_NUMBER): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = formatWhatsAppOrderMessage(order);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Directly opens WhatsApp in a new browser tab/app
 */
export function openWhatsAppOrder(order: Order, phone: string = CAFE_WHATSAPP_NUMBER): void {
  const url = getWhatsAppClickToChatUrl(order, phone);
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export const whatsappService = {
  CAFE_WHATSAPP_NUMBER,
  CAFE_WHATSAPP_DISPLAY,
  getOrderVerificationUrl,
  formatWhatsAppOrderMessage,
  getWhatsAppClickToChatUrl,
  openWhatsAppOrder,
};
