import React from 'react';
import { useCart } from '../../context/CartContext';
import { ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const FloatingCartButton: React.FC = () => {
  const { getCartCount, getCartTotal, setIsCartOpen } = useCart();
  const count = getCartCount();
  const total = getCartTotal();

  if (count === 0) return null;

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed bottom-24 right-6 z-40 group flex items-center gap-3 px-5 py-3.5 rounded-full bg-espresso-900/90 hover:bg-espresso-850 backdrop-blur-xl border border-copper-400/40 text-white shadow-2xl shadow-black/80 hover:shadow-glow-copper hover:scale-105 active:scale-95 transition-all duration-300 select-none animate-fadeIn"
      aria-label="Open tasting cart"
    >
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-copper-500 flex items-center justify-center text-espresso-950">
          <ShoppingBag className="w-4 h-4" />
        </div>
        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-espresso-950 font-mono text-[11px] font-bold flex items-center justify-center shadow-md animate-bounce">
          {count}
        </span>
      </div>

      <div className="flex flex-col text-left">
        <span className="text-[10px] uppercase font-semibold tracking-wider text-copper-300">
          Tasting Tray
        </span>
        <span className="text-xs font-serif font-bold text-white font-mono">
          {formatCurrency(total)}
        </span>
      </div>
    </button>
  );
};
