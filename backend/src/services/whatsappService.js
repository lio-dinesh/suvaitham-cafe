import { config } from '../config/env.js';

const CAFE_PHONE = process.env.CAFE_WHATSAPP_NUMBER || '8220356929';
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN || '';
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || '';

/**
 * Formats a clean WhatsApp order message string
 */
export function formatOrderMessage(order) {
  const lines = [];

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
    lines.push(`₹${item.subtotal || item.price * item.quantity}`);
    lines.push('');
  });

  lines.push('*Subtotal:*');
  lines.push(`₹${order.subtotal}`);
  lines.push('');

  if (order.taxes > 0) {
    lines.push('*Taxes & Charges:*');
    lines.push(`₹${order.taxes}`);
    lines.push('');
  }

  lines.push('*Total Amount:*');
  lines.push(`₹${order.total}`);
  lines.push('');

  if (order.specialInstructions && order.specialInstructions.trim()) {
    lines.push('*Special Instructions:*');
    lines.push(order.specialInstructions.trim());
    lines.push('');
  }

  lines.push('*Order Status:*');
  lines.push(order.status || 'PENDING');
  lines.push('');

  const verificationUrl = order.qrVerificationUrl || `${config.clientUrl}/order/${order.orderId}`;
  lines.push('*QR Verification:*');
  lines.push(verificationUrl);

  return lines.join('\n');
}

/**
 * Dispatches an automated WhatsApp notification via WhatsApp Business Cloud API (Level 2)
 * or logs the structured notification for Level 1 click-to-chat.
 */
export async function sendNewOrderNotification(order) {
  try {
    const formattedText = formatOrderMessage(order);

    // If Cloud API credentials are present, attempt automated delivery
    if (WHATSAPP_TOKEN && WHATSAPP_PHONE_NUMBER_ID) {
      const endpoint = `https://graph.facebook.com/v19.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;
      
      const payload = {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: `91${CAFE_PHONE.replace(/[^0-9]/g, '')}`,
        type: 'text',
        text: {
          preview_url: true,
          body: formattedText,
        },
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorDetails = await response.json().catch(() => ({}));
        console.warn('WhatsApp Cloud API delivery note:', errorDetails);
        return {
          delivered: false,
          method: 'cloud-api',
          error: errorDetails,
        };
      }

      const result = await response.json();
      console.log('WhatsApp notification dispatched via Cloud API:', result);
      return {
        delivered: true,
        method: 'cloud-api',
        data: result,
      };
    }

    // Default Level 1 mode: Log structured notification
    console.log('\n--- [SUVAITHAM WHATSAPP NOTIFICATION DISPATCH] ---');
    console.log(`To Cafe: +91 ${CAFE_PHONE}`);
    console.log(formattedText);
    console.log('--------------------------------------------------\n');

    return {
      delivered: true,
      method: 'click-to-chat-ready',
      message: 'Notification formatted and ready for click-to-chat.',
    };
  } catch (error) {
    // WhatsApp failure must never fail the order
    console.warn('WhatsApp notification service note:', error.message);
    return {
      delivered: false,
      error: error.message,
    };
  }
}

export const whatsappService = {
  formatOrderMessage,
  sendNewOrderNotification,
};
