import React from 'react';
import { MenuItem } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge, FoodTypeDot } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { formatCurrency } from '../utils/formatters';
import { Sparkles, ArrowRight, Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export interface FeaturedMenuSectionProps {
  items: MenuItem[];
  onViewAllMenu: () => void;
}

export const FeaturedMenuSection: React.FC<FeaturedMenuSectionProps> = ({
  items,
  onViewAllMenu,
}) => {
  const { addToCart, getItemQuantity } = useCart();

  return (
    <section id="featured" className="py-24 sm:py-32 relative bg-espresso-950 overflow-hidden border-t border-white/5">
      {/* Warm Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-copper-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="Our Signature Repertoire"
            title="The Grand Signatures"
            subtitle="The definitive taste of Tamil Nadu — from our legendary brass davara degree filter coffee to golden ghee roast dosas, flaky egg puffs, and crispy 4 PM onion bajjis."
            align="left"
            className="mb-0"
          />

          <div className="mt-6 md:mt-0">
            <Button
              variant="outline"
              size="md"
              onClick={onViewAllMenu}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Full Menu
            </Button>
          </div>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => {
            const qty = getItemQuantity(item.id);

            return (
              <article
                key={item.id}
                className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between glass-card-hover border-white/5 hover:border-copper-400/40"
              >
                <div>
                  {/* Food Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-espresso-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-transparent to-transparent opacity-85" />

                    {/* Tags & Badges */}
                    <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                      <Badge variant="gold" size="sm">
                        <Sparkles className="w-3 h-3 text-copper-400" />
                        Signature
                      </Badge>
                      {item.dietary?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="dietary" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Food Type Indicator */}
                    <div className="absolute top-4 right-4 bg-espresso-950/80 p-1.5 rounded-lg border border-white/10 backdrop-blur-md">
                      <FoodTypeDot type={item.foodType} />
                    </div>

                    {/* Price Tag in INR */}
                    <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-espresso-950/85 backdrop-blur-md border border-white/15 text-copper-300 font-serif font-semibold text-lg shadow-lg">
                      {formatCurrency(item.price)}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-sans font-semibold tracking-widest text-copper-400 uppercase">
                        {item.category}
                      </span>
                      {item.tamilName && (
                        <span className="text-xs text-cafe-400/80 font-sans">
                          {item.tamilName}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-serif text-white font-medium mb-2 group-hover:text-copper-300 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-cafe-300/80 font-light leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {item.serving && (
                      <p className="text-xs text-copper-400/90 font-light italic">
                        ✦ {item.serving}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between gap-4 mt-auto">
                  <span className="text-xs text-cafe-400 font-mono">
                    ⏱ {item.prepTime || 'Freshly made'}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                      qty > 0
                        ? 'bg-copper-500 text-espresso-950 shadow-glow-copper scale-102 font-bold'
                        : 'bg-white/5 hover:bg-copper-500 hover:text-espresso-950 text-white border border-white/10'
                    }`}
                    aria-label={`Add ${item.name} to tasting tray`}
                  >
                    {qty > 0 ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>In Tray ({qty})</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Tray</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
