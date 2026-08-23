import React from 'react';
import { OrderType, CustomerInfo, CartItem } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { User, Phone, UtensilsCrossed, ShoppingBag, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

interface OrderReviewProps {
  cart: CartItem[];
  orderType: OrderType;
  tableNumber?: string;
  customerInfo: CustomerInfo;
  subtotal: number;
  taxes: number;
  total: number;
}

export const OrderReview: React.FC<OrderReviewProps> = ({
  cart,
  orderType,
  tableNumber,
  customerInfo,
  subtotal,
  taxes,
  total,
}) => {
  return (
    <div className="space-y-4 text-cafe-100">
      {/* Customer & Order Type Summary Card */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <span className="text-xs font-semibold uppercase tracking-wider text-cafe-400">
            Order Summary
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" /> Ready to Confirm
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2 text-cafe-300">
            <User className="w-3.5 h-3.5 text-copper-400 shrink-0" />
            <div>
              <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Customer</span>
              <span className="text-white font-medium">{customerInfo.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-cafe-300">
            <Phone className="w-3.5 h-3.5 text-copper-400 shrink-0" />
            <div>
              <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Mobile</span>
              <span className="text-white font-mono">+91 {customerInfo.phone}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-cafe-300 sm:col-span-2">
            {orderType === 'DINE-IN' ? (
              <>
                <UtensilsCrossed className="w-3.5 h-3.5 text-copper-400 shrink-0" />
                <div>
                  <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Order Type</span>
                  <span className="text-copper-300 font-semibold">
                    🍽 DINE-IN — Table {tableNumber || '1'}
                  </span>
                </div>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-copper-400 shrink-0" />
                <div>
                  <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Order Type</span>
                  <span className="text-copper-300 font-semibold">🛍 TAKEAWAY (Front Counter Pickup)</span>
                </div>
              </>
            )}
          </div>

          {customerInfo.specialInstructions && (
            <div className="flex items-start gap-2 text-cafe-300 sm:col-span-2 pt-2 border-t border-white/5">
              <FileText className="w-3.5 h-3.5 text-copper-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-cafe-500 block text-[10px] uppercase font-semibold">
                  Special Notes
                </span>
                <span className="text-cafe-200 italic font-light">
                  "{customerInfo.specialInstructions}"
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selected Items List */}
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-cafe-400 block px-1">
          Items in your order ({cart.reduce((s, c) => s + c.quantity, 0)})
        </span>

        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
          {cart.map(({ item, quantity }) => (
            <div
              key={item.id}
              className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-9 h-9 rounded-lg object-cover border border-white/10 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-white font-medium truncate">{item.name}</p>
                  <p className="text-cafe-400 font-mono text-[11px]">
                    {formatCurrency(item.price)} × {quantity}
                  </p>
                </div>
              </div>

              <span className="font-mono text-copper-300 font-semibold shrink-0">
                {formatCurrency(item.price * quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="p-4 rounded-2xl bg-espresso-900/80 border border-white/10 space-y-2 text-xs">
        <div className="flex justify-between text-cafe-300">
          <span>Subtotal</span>
          <span className="font-mono text-white">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-cafe-400">
          <span>Taxes & Kitchen Charges (5% GST)</span>
          <span className="font-mono text-cafe-300">{formatCurrency(taxes)}</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-semibold text-white">
          <span className="font-serif">Grand Total</span>
          <span className="font-serif text-lg text-copper-400">{formatCurrency(total)}</span>
        </div>
      </div>

      {/* Security & Verification Guarantee */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-cafe-400 font-light pt-1">
        <ShieldCheck className="w-3.5 h-3.5 text-copper-400" />
        <span>Verified order • Instant QR receipt generated upon confirmation</span>
      </div>
    </div>
  );
};
