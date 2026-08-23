import React, { useEffect, useState, useCallback } from 'react';
import { Order, OrderStatus } from '../../types';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatters';
import { siteConfig } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Sparkles,
  ChefHat,
  PackageCheck,
  Radio,
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface OrderVerificationViewProps {
  orderId: string;
  onBackToHome: () => void;
}

export const OrderVerificationView: React.FC<OrderVerificationViewProps> = ({
  orderId,
  onBackToHome,
}) => {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSynced, setLastSynced] = useState<Date>(new Date());
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const loadOrderData = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      setError(null);
      const res = await orderService.getOrder(orderId);
      if (res.success && res.data) {
        setOrder(res.data);
        setLastSynced(new Date());
      } else if (!silent) {
        setError(res.error || `Order "${orderId}" could not be verified on the server.`);
      }
    } catch (err: any) {
      if (!silent) {
        setError(err.message || 'Failed to verify order details.');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, [orderId]);

  // Initial load
  useEffect(() => {
    if (orderId) {
      loadOrderData(false);
    }
  }, [orderId, loadOrderData]);

  // Real-time live status polling every 4 seconds
  useEffect(() => {
    if (!orderId) return;

    const interval = setInterval(() => {
      loadOrderData(true);
    }, 4000);

    return () => clearInterval(interval);
  }, [orderId, loadOrderData]);

  // Handle manual/demo status update
  const handleStatusChange = async (newStatus: OrderStatus) => {
    if (!order) return;
    try {
      setIsUpdatingStatus(true);
      const res = await orderService.updateOrderStatus(order.orderId, newStatus);
      if (res.success && res.data) {
        setOrder(res.data);
      }
    } catch (err) {
      console.warn('Status update note:', err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'CONFIRMED':
        return {
          label: 'ORDER CONFIRMED',
          icon: CheckCircle2,
          color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
        };
      case 'PREPARING':
        return {
          label: 'IN THE KITCHEN PREPARING',
          icon: ChefHat,
          color: 'text-amber-400 bg-amber-500/20 border-amber-400/40 animate-pulse',
        };
      case 'READY':
        return {
          label: 'READY FOR SERVING / PICKUP',
          icon: PackageCheck,
          color: 'text-cyan-300 bg-cyan-500/20 border-cyan-400/40 font-bold shadow-lg shadow-cyan-950/40 animate-bounce',
        };
      case 'COMPLETED':
        return {
          label: 'COMPLETED & SERVED',
          icon: CheckCircle2,
          color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        };
      case 'CANCELLED':
        return {
          label: 'CANCELLED',
          icon: AlertCircle,
          color: 'text-red-400 bg-red-500/15 border-red-500/30',
        };
      case 'PENDING':
      default:
        return {
          label: 'PENDING CAFE ACCEPTANCE',
          icon: Clock,
          color: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
        };
    }
  };

  return (
    <div className="min-h-screen bg-espresso-950 text-cafe-100 py-12 px-4 sm:px-6 flex flex-col items-center justify-center relative">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-copper-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg mx-auto z-10 space-y-5">
        {/* Back Button & Realtime Status Indicator */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs font-medium text-cafe-400 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5"
          >
            <ArrowLeft className="w-4 h-4 text-copper-400" />
            Back to Menu
          </button>

          {/* Real-time sync indicator */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-300">
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>LIVE SYNC</span>
          </div>
        </div>

        {loading ? (
          <div className="glass-card p-12 rounded-3xl border border-white/10 text-center space-y-4">
            <Loader2 className="w-10 h-10 text-copper-400 animate-spin mx-auto" />
            <h3 className="font-serif text-lg text-white">Verifying Order #{orderId}...</h3>
            <p className="text-xs text-cafe-400">Connecting to Suvaitham live kitchen server</p>
          </div>
        ) : error || !order ? (
          <div className="glass-card p-8 rounded-3xl border border-red-500/30 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">Order Not Found</h3>
            <p className="text-xs text-cafe-300 max-w-sm mx-auto">{error}</p>
            <Button variant="gold" size="md" onClick={onBackToHome} className="mt-2">
              Browse Cafe Menu
            </Button>
          </div>
        ) : (
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-copper-400/40 shadow-2xl backdrop-blur-2xl space-y-6">
            {/* Header / Brand */}
            <div className="text-center space-y-2 border-b border-white/10 pb-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-copper-500/15 border border-copper-400/30 text-copper-300 text-xs font-medium mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-copper-400" />
                <span>Official QR Order Receipt</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-white">
                {siteConfig.name}
              </h2>
              <p className="text-xs text-copper-400 font-sans tracking-widest uppercase">
                {siteConfig.tagline} • Tamil Nadu
              </p>
            </div>

            {/* Verification Status Pill */}
            <div className="text-center space-y-2">
              <div>
                {(() => {
                  const badge = getStatusBadge(order.status);
                  const Icon = badge.icon;
                  return (
                    <span className={cn('inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border shadow-md', badge.color)}>
                      <Icon className="w-4 h-4 shrink-0" />
                      {badge.label}
                    </span>
                  );
                })()}
              </div>

              <p className="text-xs text-cafe-400 font-mono">
                Order Verified ✓ • Realtime Status Active
              </p>
            </div>

            {/* Order Identity Card */}
            <div className="p-4 rounded-2xl bg-espresso-950/80 border border-white/10 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Order ID</span>
                <span className="font-mono text-sm font-bold text-copper-400">{order.orderId}</span>
              </div>

              <div>
                <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Order Type</span>
                <span className="text-white font-medium">
                  {order.orderType === 'DINE-IN'
                    ? `🍽 Dine-In (Table ${order.tableNumber || '1'})`
                    : '🛍 Takeaway'}
                </span>
              </div>

              <div>
                <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Customer</span>
                <span className="text-white font-medium">{order.customerName}</span>
              </div>

              <div>
                <span className="text-cafe-500 block text-[10px] uppercase font-semibold">Time Placed</span>
                <span className="text-cafe-300 font-mono text-[11px]">
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'Just now'}
                </span>
              </div>
            </div>

            {/* Items List */}
            <div className="space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-cafe-400 block">
                Ordered Items ({order.items.length})
              </span>

              <div className="divide-y divide-white/5 rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden">
                {order.items.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-copper-500/20 text-copper-300 font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                        {item.quantity}×
                      </span>
                      <span className="text-white font-medium">{item.name}</span>
                    </div>

                    <span className="font-mono text-copper-300 font-semibold">
                      {formatCurrency(item.subtotal || item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="p-4 rounded-2xl bg-espresso-900/80 border border-white/10 space-y-1.5 text-xs">
              <div className="flex justify-between text-cafe-300">
                <span>Subtotal</span>
                <span className="font-mono text-white">{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-cafe-400">
                <span>Taxes & Charges (5% GST)</span>
                <span className="font-mono text-cafe-300">{formatCurrency(order.taxes)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-bold text-white">
                <span className="font-serif">Total Amount</span>
                <span className="font-serif text-base text-copper-400 font-bold">
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>

            {/* Special Notes if any */}
            {order.specialInstructions && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-cafe-300">
                <span className="text-[10px] uppercase font-semibold text-copper-400 block mb-0.5">
                  Special Kitchen Notes:
                </span>
                <p className="italic font-light">"{order.specialInstructions}"</p>
              </div>
            )}

            {/* Live Kitchen Status Simulator / Staff Controls (Demo & Kitchen Toggle) */}
            <div className="p-3.5 rounded-2xl bg-espresso-950/90 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-cafe-400">
                <span className="font-semibold uppercase tracking-wider text-copper-400 flex items-center gap-1.5">
                  <ChefHat className="w-3.5 h-3.5 text-copper-400" />
                  Live Kitchen Status Simulation
                </span>
                <span className="font-mono text-[10px] text-cafe-500">
                  Synced: {lastSynced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {(['PENDING', 'PREPARING', 'READY', 'COMPLETED'] as OrderStatus[]).map(st => (
                  <button
                    key={st}
                    disabled={isUpdatingStatus}
                    onClick={() => handleStatusChange(st)}
                    className={cn(
                      'py-1.5 px-2 rounded-lg text-[10px] font-mono transition-all uppercase',
                      order.status === st
                        ? 'bg-copper-500 text-espresso-950 font-bold shadow-md shadow-copper-500/25 ring-1 ring-amber-300/40'
                        : 'bg-white/5 hover:bg-white/10 text-cafe-300 hover:text-white border border-white/5'
                    )}
                  >
                    {st === 'PREPARING' ? 'Kitchen' : st === 'READY' ? 'Ready' : st.toLowerCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <Button
                variant="gold"
                size="md"
                onClick={onBackToHome}
                leftIcon={<Sparkles className="w-4 h-4" />}
                className="w-full font-semibold text-xs"
              >
                Place Another Order
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
