import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/ui/Button';
import { ArrowRight, Sparkles, Coffee, Flame, PackageCheck, Utensils, Cake } from 'lucide-react';

export interface HeroSectionProps {
  onExploreMenu: () => void;
  onReserveTable: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreMenu,
  onReserveTable,
}) => {
  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* ======================================================== */}
      {/* 1. CINEMATIC RISING COFFEE BACKGROUND & LIQUID MOTION */}
      {/* ======================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated Rising & Breathing Coffee Image */}
        <img
          src={siteConfig.heroImage}
          alt="Suwaitham Traditional Tamil Nadu Filter Coffee"
          className="w-full h-full object-cover object-center animate-coffee-rise"
        />

        {/* Ambient Swirling Crema & Liquid Glow Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full animate-crema-swirl opacity-30 bg-radial-gradient from-amber-500/30 via-copper-600/15 to-transparent blur-[80px]" />

        {/* Concentric Decoction Ripples Expanding Outward */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-amber-400/30 animate-liquid-ripple" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-copper-400/25 animate-liquid-ripple-delayed" />

        {/* ======================================================== */}
        {/* 2. RISING HOT STEAM WISPS (AUTHENTIC FILTER COFFEE AROMA) */}
        {/* ======================================================== */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Steam Wisp 1 */}
          <div className="absolute bottom-1/4 left-[38%] w-48 h-96 bg-gradient-to-t from-amber-200/20 via-white/10 to-transparent rounded-full blur-3xl animate-steam-1" />
          {/* Steam Wisp 2 */}
          <div className="absolute bottom-1/4 right-[38%] w-56 h-96 bg-gradient-to-t from-copper-300/20 via-white/15 to-transparent rounded-full blur-3xl animate-steam-2" />
          {/* Steam Wisp 3 */}
          <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-64 h-80 bg-gradient-to-t from-amber-100/15 via-white/8 to-transparent rounded-full blur-2xl animate-steam-3" />
        </div>

        {/* ======================================================== */}
        {/* 3. ASCENDING COFFEE AROMA PARTICLES */}
        {/* ======================================================== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-20 left-[30%] w-2 h-2 rounded-full bg-amber-400/60 blur-[1px] animate-aroma-particle" style={{ animationDelay: '0s' }} />
          <div className="absolute bottom-28 left-[45%] w-1.5 h-1.5 rounded-full bg-copper-300/70 blur-[1px] animate-aroma-particle" style={{ animationDelay: '1.8s' }} />
          <div className="absolute bottom-16 right-[35%] w-2.5 h-2.5 rounded-full bg-amber-300/50 blur-[2px] animate-aroma-particle" style={{ animationDelay: '3.4s' }} />
          <div className="absolute bottom-24 right-[48%] w-1.5 h-1.5 rounded-full bg-orange-400/60 blur-[1px] animate-aroma-particle" style={{ animationDelay: '4.7s' }} />
        </div>

        {/* Luxury Dark Vignettes & Contrast Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/70 to-espresso-950/40" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-espresso-950/50 to-espresso-950 opacity-90" />
      </div>

      {/* Ambient Warm Glow Spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-copper-500/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* ======================================================== */}
      {/* 4. HERO FOREGROUND CONTENT */}
      {/* ======================================================== */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        
        {/* Suwaitham Gold Logo Crest */}
        <div className="mb-6 relative group">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-copper-400/80 p-1 bg-espresso-950/90 backdrop-blur-xl shadow-2xl shadow-copper-500/30 group-hover:scale-105 transition-transform duration-500">
            <img
              src={siteConfig.logo}
              alt="Suwaitham Café & Bakery"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute -inset-2 bg-gradient-to-r from-copper-500 to-amber-500 rounded-full blur-lg opacity-30 group-hover:opacity-60 transition-opacity -z-10" />
        </div>

        {/* Cultural Eyebrow Pill */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-pill border-copper-400/30 mb-6 shadow-glow-copper animate-float-gentle">
          <span className="w-2 h-2 rounded-full bg-copper-400 animate-ping" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-copper-300 font-sans">
            சுவைதம் • Good Food. Great Vibes.
          </span>
        </div>

        {/* Cinematic Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-medium text-white tracking-tight leading-[1.08] mb-5">
          A Taste of <br />
          <span className="copper-gradient-text italic font-normal">
            Tamil Nadu Kaapi & Bakery
          </span>
        </h1>

        {/* Atmospheric Subtitle */}
        <p className="text-base sm:text-lg text-cafe-200/90 font-light max-w-2xl leading-relaxed mb-8 text-balance">
          {siteConfig.subTagline}
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14">
          <Button
            variant="gold"
            size="lg"
            onClick={onExploreMenu}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full sm:w-auto text-base px-8 py-4 font-semibold shadow-xl shadow-copper-500/20"
          >
            Explore Tasting Menu
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={onReserveTable}
            leftIcon={<Sparkles className="w-4 h-4 text-copper-400" />}
            className="w-full sm:w-auto text-base px-8 py-4 backdrop-blur-md"
          >
            Reserve Table / Vanakkam
          </Button>
        </div>

        {/* 5 Brand Pillars (Direct from Suwaitham Emblem) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 w-full max-w-4xl pt-6 border-t border-white/10">
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl glass-card border-white/5 text-center">
            <Coffee className="w-5 h-5 text-copper-400 mb-1.5" />
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white">Tea & Coffee</h4>
            <p className="text-[10px] text-cafe-400">Degree Kaapi & Chai</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-2xl glass-card border-white/5 text-center">
            <Flame className="w-5 h-5 text-copper-400 mb-1.5" />
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white">Tiffin & Snacks</h4>
            <p className="text-[10px] text-cafe-400">Hot 4 PM Bajjis</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-2xl glass-card border-white/5 text-center">
            <PackageCheck className="w-5 h-5 text-copper-400 mb-1.5" />
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white">Puffs & Buns</h4>
            <p className="text-[10px] text-cafe-400">Oven-Fresh Daily</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-2xl glass-card border-white/5 text-center">
            <Utensils className="w-5 h-5 text-copper-400 mb-1.5" />
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white">Egg & Chicken</h4>
            <p className="text-[10px] text-cafe-400">Puffs, Rolls & Bonda</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-2xl glass-card border-white/5 text-center col-span-2 sm:col-span-1">
            <Cake className="w-5 h-5 text-copper-400 mb-1.5" />
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white">Cakes & Sweets</h4>
            <p className="text-[10px] text-cafe-400">Mysore Pak & Cakes</p>
          </div>
        </div>
      </div>
    </section>
  );
};
