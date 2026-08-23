import React from 'react';
import { Order } from '../../types';
import { QRCodeGenerator } from './QRCodeGenerator';
import { formatCurrency } from '../../utils/formatters';
import { whatsappService } from '../../services/whatsappService';
import { Button } from '../ui/Button';
import {
  Check,
  Printer,
  ShoppingBag,
  MessageCircle,
  Copy,
  ExternalLink,
} from 'lucide-react';

interface OrderConfirmationProps {
  order: Order;
  onClose: () => void;
  onResetOrder?: () => void;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  order,
  onClose,
  onResetOrder,
}) => {
  const [copiedId, setCopiedId] = React.useState(false);
  const verificationUrl =
    order.qrVerificationUrl || whatsappService.getOrderVerificationUrl(order.orderId);

  const handleCopyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(order.orderId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  const handleOpenWhatsApp = () => {
    whatsappService.openWhatsAppOrder(order);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 text-cafe-100 animate-fadeIn">
      {/* 1. Header Banner & Success Icon */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-copper-600 to-amber-400 text-espresso-950 shadow-xl shadow-copper-500/25 ring-4 ring-copper-400/20 mb-1 animate-bounce duration-1000">
          <Check className="w-7 h-7 stroke-[2.5]" />
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-wide">
          Order Confirmed!
        </h3>
        <p className="text-xs sm:text-sm text-copper-300/90 max-w-sm mx-auto font-light">
          Your order has been placed with <strong className="font-semibold text-white">Suvaitham Café & Bakery</strong>.
        </p>
      </div>

      {/* 2. Order ID Pill */}
      <div className="p-3.5 rounded-2xl bg-espresso-900/90 border border-copper-400/30 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <span className="text-[10px] uppercase font-semibold tracking-wider text-cafe-400 block">
            Unique Order ID
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-copper-400 tracking-wider">
            {order.orderId}
          </span>
        </div>

        <button
          onClick={handleCopyOrderId}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-cafe-300 hover:text-white border border-white/10 transition-colors flex items-center gap-1.5 text-xs"
          title="Copy Order ID"
        >
          {copiedId ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-copper-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* 3. Scannable QR Code Card */}
      <div className="glass-card p-5 rounded-3xl border border-white/10 text-center space-y-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-cafe-300 block">
          Show this QR at the Cafe
        </span>

        <QRCodeGenerator
          value={verificationUrl}
          orderId={order.orderId}
          size={180}
          showActions={true}
        />

        <p className="text-[11px] text-cafe-400 font-light max-w-xs mx-auto">
          Scan with any mobile camera or QR reader to verify order details & live kitchen status.
        </p>
      </div>

      {/* 4. WhatsApp Order Notification Card */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-espresso-900/80 to-emerald-950/40 border border-emerald-500/30 space-y-3 shadow-lg shadow-emerald-950/40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-semibold text-white flex items-center gap-1.5">
              WhatsApp Order Ready
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h4>
            <p className="text-[11px] text-cafe-300/80">
              Send your order directly to the cafe staff at <strong>+91 82203 56929</strong>
            </p>
          </div>
        </div>

        <Button
          variant="gold"
          size="sm"
          onClick={handleOpenWhatsApp}
          leftIcon={<MessageCircle className="w-4 h-4" />}
          rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium border-emerald-400/40 shadow-lg shadow-emerald-900/50"
        >
          Open WhatsApp & Send Order
        </Button>
      </div>

      {/* 5. Order Details Summary Card */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3 text-xs">
        <div className="flex justify-between items-center pb-2 border-b border-white/5">
          <span className="font-semibold text-white">Order Details</span>
          <span className="text-copper-400 font-mono font-medium">
            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="space-y-1.5 text-cafe-300">
          <div className="flex justify-between">
            <span className="text-cafe-400">Customer</span>
            <span className="text-white font-medium">{order.customerName}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-cafe-400">Mobile</span>
            <span className="text-white font-mono">+91 {order.phone}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-cafe-400">Type</span>
            <span className="text-copper-300 font-semibold">
              {order.orderType === 'DINE-IN'
                ? `🍽 Dine-In (Table ${order.tableNumber || '1'})`
                : '🛍 Takeaway (Counter Pickup)'}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-cafe-400">Status</span>
            <span className="text-amber-400 font-medium px-2 py-0.5 rounded-md bg-amber-400/10 border border-amber-400/20">
              {order.status || 'PENDING'}
            </span>
          </div>
        </div>

        {/* Itemized Quick List */}
        <div className="pt-2 border-t border-white/5 space-y-1">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-[11px] text-cafe-300">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span className="font-mono text-white">
                {formatCurrency(item.subtotal || item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-semibold text-white">
          <span>Total Paid / Payable</span>
          <span className="font-serif text-base text-copper-400 font-bold">
            {formatCurrency(order.total)}
          </span>
        </div>
      </div>

      {/* 6. Action CTAs */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
        <Button
          variant="outline"
          size="md"
          onClick={handlePrint}
          leftIcon={<Printer className="w-4 h-4 text-copper-400" />}
          className="w-full sm:flex-1 text-xs"
        >
          Print Receipt
        </Button>

        <Button
          variant="gold"
          size="md"
          onClick={() => {
            if (onResetOrder) onResetOrder();
            onClose();
          }}
          leftIcon={<ShoppingBag className="w-4 h-4" />}
          className="w-full sm:flex-1 text-xs font-semibold"
        >
          Back to Menu
        </Button>
      </div>
    </div>
  );
};
