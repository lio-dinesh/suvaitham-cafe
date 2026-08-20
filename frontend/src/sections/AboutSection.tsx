import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../data/siteConfig';
import { Sparkles, Heart, Leaf, PackageCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-espresso-950/80 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Our Heritage & Philosophy"
          title="The Food You Grew Up Loving, Elevated"
          subtitle="We created ANANYA to honor the comforting familiarity of Tamil Nadu's local tea shops, iconic corner bakeries, and slow tiffin counters — presented in a serene contemporary sanctuary."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-12">
          {/* Left Column: Atmospheric Image Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/5] bg-espresso-900">
              <img
                src={siteConfig.storyImage}
                alt="Tamil Nadu Cafe & Bakery Tiffin, Puffs & Kaapi"
                className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-transparent to-transparent" />

              {/* Floating Quality Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-card border-white/15 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-copper-300">80:20</span>
                    <p className="text-[10px] sm:text-xs text-cafe-300 font-medium uppercase tracking-wider mt-0.5">
                      Arabica & Chicory
                    </p>
                  </div>
                  <div className="h-10 w-[1px] bg-white/15" />
                  <div>
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-copper-300">100%</span>
                    <p className="text-[10px] sm:text-xs text-cafe-300 font-medium uppercase tracking-wider mt-0.5">
                      Pure Cow Ghee
                    </p>
                  </div>
                  <div className="h-10 w-[1px] bg-white/15" />
                  <div>
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-copper-300">Daily</span>
                    <p className="text-[10px] sm:text-xs text-cafe-300 font-medium uppercase tracking-wider mt-0.5">
                      Oven-Fresh Bakes
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Copper Glow */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-copper-600/20 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Right Column: Narrative Story & Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-5 text-cafe-200/90 font-light leading-relaxed text-base sm:text-lg">
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal">
                Tamil Nadu Street-Food Familiarity + Traditional Bakery Craft
              </h3>
              <p>
                From the unmistakable aroma of morning degree decoction brewing in brass filters to the 4 PM sizzle of hot onion bajjis hitting fresh groundnut oil, <strong className="text-white font-semibold">{siteConfig.name}</strong> brings together the everyday comfort foods of Tamil Nadu with high-end culinary craft.
              </p>
              <p>
                Our bakery section honors nostalgic corner bakeries with golden flaky egg puffs, pepper chicken puffs, warm veg puffs, and sweet thengai coconut buns. Every dish is prepared with uncompromising freshness, pure ingredients, and timeless love.
              </p>
            </div>

            {/* 4 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="p-5 rounded-2xl glass-card border-white/5 hover:border-copper-400/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-copper-500/20 flex items-center justify-center mb-3 text-copper-300">
                  <Leaf className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-white font-medium mb-1">Estate Micro-Lots</h4>
                <p className="text-xs text-cafe-300/80 leading-relaxed font-light">
                  Chikmagalur shade-grown coffee and Nilgiri CTC leaf teas.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border-white/5 hover:border-copper-400/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-copper-500/20 flex items-center justify-center mb-3 text-copper-300">
                  <PackageCheck className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-white font-medium mb-1">Authentic Bakery Puffs</h4>
                <p className="text-xs text-cafe-300/80 leading-relaxed font-light">
                  Oven-fresh egg puffs, chicken pepper puffs, and coconut sweet buns.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border-white/5 hover:border-copper-400/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-copper-500/20 flex items-center justify-center mb-3 text-copper-300">
                  <Heart className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-white font-medium mb-1">Pure Country Ghee</h4>
                <p className="text-xs text-cafe-300/80 leading-relaxed font-light">
                  Crisp ghee roast dosas, podi idlis, and saffron Mysore Pak.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border-white/5 hover:border-copper-400/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-copper-500/20 flex items-center justify-center mb-3 text-copper-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-white font-medium mb-1">Acoustic Teak Sanctuary</h4>
                <p className="text-xs text-cafe-300/80 leading-relaxed font-light">
                  Modern design with high-speed fiber internet and cozy booths.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
