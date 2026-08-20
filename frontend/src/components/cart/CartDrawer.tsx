import React from 'react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export interface CartDrawerProps {
  onProceedInquiry?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedInquiry }) => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
  } = useCart();

  if (!isCartOpen) return null;

  const totalAmount = getCartTotal();
  const totalCount = getCartCount();

  const handleCheckoutDemo = () => {
    setIsCartOpen(false);
    if (onProceedInquiry) {
      onProceedInquiry();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-espresso-950/95 border-l border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col justify-between text-cafe-100">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-white">Your Tasting Tray</h3>
                <p className="text-xs text-cafe-400">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-cafe-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-copper-400"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cafe-400 mb-4">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h4 className="font-serif text-lg text-white mb-1">Your tray is empty</h4>
                <p className="text-xs text-cafe-400 max-w-xs mb-6 font-light">
                  Explore our authentic South Indian filter coffees, hot bajjis, and slow-crafted tiffins.
                </p>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => {
                    setIsCartOpen(false);
                    const el = document.getElementById('menu');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Explore Menu
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cafe-400">
                    Selected Items
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-copper-400/80 hover:text-copper-300 transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Tray
                  </button>
                </div>

                {cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="glass-card p-4 rounded-2xl flex items-center gap-4 border border-white/5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <h4 className="font-serif text-sm font-medium text-white truncate">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-xs text-copper-400 font-semibold mb-2">
                        {formatCurrency(item.price)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-lg bg-white/5 border border-white/10">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="p-1 text-cafe-300 hover:text-white hover:bg-white/10 rounded-l-lg transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-medium text-white">
                            {quantity}
                          </span>
                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="p-1 text-cafe-300 hover:text-white hover:bg-white/10 rounded-r-lg transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-xs text-cafe-400/80 font-mono ml-auto">
                          {formatCurrency(item.price * quantity)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 text-cafe-500 hover:text-red-400 transition-colors"
                      aria-label="Remove item"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Footer & Order Summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-espresso-900/90 space-y-4">
              <div className="space-y-1.5 text-xs text-cafe-300">
                <div className="flex justify-between">
                  <span>Estimated Subtotal</span>
                  <span className="font-mono text-white">{formatCurrency(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-cafe-400">
                  <span>Taxes & Kitchen Charges</span>
                  <span>Calculated at Table</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-medium text-white">
                  <span>Total Estimated</span>
                  <span className="font-serif text-lg text-copper-400 font-semibold">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              <Button
                variant="gold"
                size="lg"
                onClick={handleCheckoutDemo}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full text-sm font-semibold"
              >
                Proceed to Table Booking / Inquiry
              </Button>

              <p className="text-[11px] text-center text-cafe-400/70 font-light flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-copper-400" />
                Demo order selection & concierge preview.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
