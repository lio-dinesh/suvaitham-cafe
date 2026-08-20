import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Coffee, Flame, Heart, PackageCheck, Sparkles } from 'lucide-react';

export const RitualSection: React.FC = () => {
  return (
    <section id="ritual" className="py-24 sm:py-32 relative bg-espresso-900/60 overflow-hidden border-t border-white/5">
      {/* Warm Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-copper-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="The Tamil Nadu Cafe Heritage"
          title="Four Pillars of Local Cafe & Bakery Culture"
          subtitle="From the aromatic froth of a meter-high degree kaapi to the first golden crunch of an evening bajji and flaky oven puffs, our cafe honors the rituals we grew up loving."
          align="center"
        />

        {/* 4 Cultural Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {/* Pillar 1 */}
          <div className="glass-card p-7 rounded-3xl relative overflow-hidden glass-card-hover group border-white/5 hover:border-copper-400/30">
            <div className="text-5xl font-serif font-bold text-white/5 absolute top-3 right-5 group-hover:text-copper-400/10 transition-colors">
              01
            </div>

            <div className="w-11 h-11 rounded-2xl bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-300 mb-5 shadow-md">
              <Coffee className="w-5 h-5" />
            </div>

            <h3 className="font-serif text-xl text-white font-medium mb-2">
              The Degree Pour
            </h3>
            <p className="text-xs text-cafe-300/85 font-light leading-relaxed mb-5">
              High-decoction Chikmagalur coffee pulled between brass tumbler and davara for that silky aerated froth.
            </p>

            <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-copper-400">
              <Sparkles className="w-3 h-3" />
              <span>Heavy Brass Davara Sets</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="glass-card p-7 rounded-3xl relative overflow-hidden glass-card-hover group border-white/5 hover:border-copper-400/30">
            <div className="text-5xl font-serif font-bold text-white/5 absolute top-3 right-5 group-hover:text-copper-400/10 transition-colors">
              02
            </div>

            <div className="w-11 h-11 rounded-2xl bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-300 mb-5 shadow-md">
              <Flame className="w-5 h-5" />
            </div>

            <h3 className="font-serif text-xl text-white font-medium mb-2">
              4 PM Kadai Sizzle
            </h3>
            <p className="text-xs text-cafe-300/85 font-light leading-relaxed mb-5">
              Hot onion bajjis, mysore bondas, and milagai bajjis fried live in fresh groundnut oil as evening tea arrives.
            </p>

            <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-copper-400">
              <Sparkles className="w-3 h-3" />
              <span>Fried to Order Daily</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="glass-card p-7 rounded-3xl relative overflow-hidden glass-card-hover group border-white/5 hover:border-copper-400/30">
            <div className="text-5xl font-serif font-bold text-white/5 absolute top-3 right-5 group-hover:text-copper-400/10 transition-colors">
              03
            </div>

            <div className="w-11 h-11 rounded-2xl bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-300 mb-5 shadow-md">
              <PackageCheck className="w-5 h-5" />
            </div>

            <h3 className="font-serif text-xl text-white font-medium mb-2">
              Oven Bakery Puffs
            </h3>
            <p className="text-xs text-cafe-300/85 font-light leading-relaxed mb-5">
              Flaky multi-layered egg puffs, pepper chicken puffs, veg puffs, and nostalgic sweet coconut buns.
            </p>

            <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-copper-400">
              <Sparkles className="w-3 h-3" />
              <span>Classic Tamil Nadu Bakery</span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="glass-card p-7 rounded-3xl relative overflow-hidden glass-card-hover group border-white/5 hover:border-copper-400/30">
            <div className="text-5xl font-serif font-bold text-white/5 absolute top-3 right-5 group-hover:text-copper-400/10 transition-colors">
              04
            </div>

            <div className="w-11 h-11 rounded-2xl bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-300 mb-5 shadow-md">
              <Heart className="w-5 h-5" />
            </div>

            <h3 className="font-serif text-xl text-white font-medium mb-2">
              Banana Leaf Tiffin
            </h3>
            <p className="text-xs text-cafe-300/85 font-light leading-relaxed mb-5">
              Stone-ground ghee roast dosas, Thatte podi idlis, and Madurai bun parottas served with rich spicy salna.
            </p>

            <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-copper-400">
              <Sparkles className="w-3 h-3" />
              <span>100% Pure Cow Ghee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
