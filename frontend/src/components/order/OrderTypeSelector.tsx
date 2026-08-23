import React from 'react';
import { OrderType } from '../../types';
import { UtensilsCrossed, ShoppingBag, Hash, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

interface OrderTypeSelectorProps {
  orderType: OrderType;
  tableNumber: string;
  onOrderTypeChange: (type: OrderType) => void;
  onTableNumberChange: (table: string) => void;
  tableError?: string;
}

export const OrderTypeSelector: React.FC<OrderTypeSelectorProps> = ({
  orderType,
  tableNumber,
  onOrderTypeChange,
  onTableNumberChange,
  tableError,
}) => {
  const commonTables = ['1', '2', '3', '4', '5', '6', '7', '8', '10', '12', 'Outdoor-1', 'Outdoor-2'];

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-300 mb-2.5">
          How would you like your order? <span className="text-copper-400">*</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* DINE-IN CARD */}
          <button
            type="button"
            onClick={() => onOrderTypeChange('DINE-IN')}
            className={cn(
              'relative p-4 rounded-2xl border text-left transition-all duration-300 flex items-start gap-3.5 group',
              orderType === 'DINE-IN'
                ? 'bg-copper-500/15 border-copper-400 shadow-lg shadow-copper-500/10 ring-1 ring-copper-400/40'
                : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
            )}
          >
            <div
              className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                orderType === 'DINE-IN'
                  ? 'bg-copper-500 text-espresso-950 shadow-md shadow-copper-500/30 font-bold'
                  : 'bg-white/5 text-cafe-300 group-hover:text-white'
              )}
            >
              <UtensilsCrossed className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-sm font-semibold text-white">🍽 DINE-IN</span>
                {orderType === 'DINE-IN' && (
                  <span className="w-2 h-2 rounded-full bg-copper-400 animate-pulse ml-auto" />
                )}
              </div>
              <p className="text-xs text-cafe-400 mt-0.5 leading-relaxed font-light">
                Enjoy hot & fresh at your cafe table with brass davara service.
              </p>
            </div>
          </button>

          {/* TAKEAWAY CARD */}
          <button
            type="button"
            onClick={() => onOrderTypeChange('TAKEAWAY')}
            className={cn(
              'relative p-4 rounded-2xl border text-left transition-all duration-300 flex items-start gap-3.5 group',
              orderType === 'TAKEAWAY'
                ? 'bg-copper-500/15 border-copper-400 shadow-lg shadow-copper-500/10 ring-1 ring-copper-400/40'
                : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
            )}
          >
            <div
              className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                orderType === 'TAKEAWAY'
                  ? 'bg-copper-500 text-espresso-950 shadow-md shadow-copper-500/30 font-bold'
                  : 'bg-white/5 text-cafe-300 group-hover:text-white'
              )}
            >
              <ShoppingBag className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-sm font-semibold text-white">🛍 TAKEAWAY</span>
                {orderType === 'TAKEAWAY' && (
                  <span className="w-2 h-2 rounded-full bg-copper-400 animate-pulse ml-auto" />
                )}
              </div>
              <p className="text-xs text-cafe-400 mt-0.5 leading-relaxed font-light">
                Packaged oven-fresh for quick pickup at the front counter.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* DINE-IN TABLE SELECTION */}
      {orderType === 'DINE-IN' && (
        <div className="p-4 rounded-2xl bg-espresso-900/70 border border-copper-400/25 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-cafe-200 flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-copper-400" />
              Table Number <span className="text-copper-400">*</span>
            </label>
            <span className="text-[11px] text-cafe-400 font-light">
              Check the small gold badge on your table
            </span>
          </div>

          {/* Quick Select Table Pills */}
          <div className="flex flex-wrap gap-1.5">
            {commonTables.map(t => (
              <button
                key={t}
                type="button"
                onClick={() => onTableNumberChange(t)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-mono transition-all',
                  tableNumber === t
                    ? 'bg-copper-500 text-espresso-950 font-bold shadow-md shadow-copper-500/20'
                    : 'bg-white/5 text-cafe-300 hover:bg-white/10 hover:text-white border border-white/10'
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Custom Table Input */}
          <div>
            <input
              type="text"
              placeholder="Or enter custom table number (e.g. Table 7)"
              value={tableNumber}
              onChange={e => onTableNumberChange(e.target.value)}
              className={cn(
                'w-full px-3.5 py-2.5 rounded-xl bg-espresso-950/90 border text-white text-sm placeholder:text-cafe-500 focus:outline-none focus:ring-2 focus:ring-copper-400 transition-colors',
                tableError ? 'border-red-500' : 'border-white/10 focus:border-copper-400'
              )}
            />
            {tableError && <p className="text-xs text-red-400 mt-1">{tableError}</p>}
          </div>
        </div>
      )}

      {/* TAKEAWAY NOTICE */}
      {orderType === 'TAKEAWAY' && (
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center gap-2.5 text-xs text-cafe-300 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-copper-400 shrink-0" />
          <span>
            Your order will be packed hot in eco-friendly banana leaf paper boxes and ready at the takeaway counter.
          </span>
        </div>
      )}
    </div>
  );
};
