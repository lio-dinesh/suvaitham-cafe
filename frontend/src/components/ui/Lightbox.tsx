import React, { useEffect, useRef } from 'react';
import { GalleryItem } from '../../types';
import { X, ChevronLeft, ChevronRight, MessageCircle, Utensils, Coffee } from 'lucide-react';
import { FoodTypeDot } from './Badge';
import { siteConfig } from '../../data/siteConfig';

export interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const thumbScrollRef = useRef<HTMLDivElement>(null);
  const isOpen = currentIndex !== null && !!items[currentIndex];
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && currentIndex !== null) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight' && currentIndex !== null) {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    // Scroll active thumbnail into view
    if (thumbScrollRef.current) {
      const activeThumb = thumbScrollRef.current.children[currentIndex] as HTMLElement;
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [isOpen, currentIndex]);

  if (!isOpen || !currentItem || currentIndex === null) return null;

  const handleWhatsAppInquiry = () => {
    const message = `Hello Suvaitham Cafe & Bakery! I am interested in: *${currentItem.title}* (${currentItem.category}). Could you please share more details / availability?`;
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-espresso-950/95 backdrop-blur-2xl p-4 sm:p-6 lg:p-8 animate-fadeIn select-none">
      {/* Background Click to Dismiss */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* Top Header Controls */}
      <div className="relative z-20 flex items-center justify-between w-full max-w-7xl mx-auto pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <FoodTypeDot type={currentItem.foodType} className="scale-110" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-copper-400">
              {currentItem.category}
            </span>
            {currentItem.combo && (
              <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {currentItem.combo}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-cafe-400/80">
            {currentIndex + 1} / {items.length}
          </span>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-copper-400"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Center Image & Details Canvas */}
      <div className="relative z-20 flex-1 max-w-7xl w-full mx-auto my-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 py-4 overflow-hidden">
        {/* Navigation Button: Prev */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex - 1 + items.length) % items.length);
          }}
          className="hidden md:flex absolute left-0 z-30 p-3 rounded-full bg-espresso-900/80 hover:bg-copper-500 text-white hover:text-espresso-950 border border-white/10 hover:border-copper-400 transition-all hover:scale-110 shadow-2xl backdrop-blur-md"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Navigation Button: Next */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex + 1) % items.length);
          }}
          className="hidden md:flex absolute right-0 z-30 p-3 rounded-full bg-espresso-900/80 hover:bg-copper-500 text-white hover:text-espresso-950 border border-white/10 hover:border-copper-400 transition-all hover:scale-110 shadow-2xl backdrop-blur-md"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* High-Res Image Container */}
        <div className="relative flex-1 w-full max-h-[50vh] sm:max-h-[60vh] lg:max-h-[68vh] flex items-center justify-center rounded-3xl overflow-hidden bg-espresso-900/60 border border-white/10 shadow-2xl group">
          <img
            src={currentItem.image}
            alt={currentItem.title}
            className="w-full h-full max-h-[68vh] object-contain rounded-2xl"
          />
          {/* Subtle Ambient Lighting underneath image */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Info & Story Details Sidebar Card */}
        <div className="w-full lg:w-[420px] shrink-0 bg-espresso-900/80 border border-white/10 rounded-3xl p-6 sm:p-7 backdrop-blur-xl flex flex-col justify-between shadow-2xl max-h-[50vh] lg:max-h-[68vh] overflow-y-auto">
          <div>
            {currentItem.tamilName && (
              <div className="text-sm font-serif font-medium text-copper-300/90 mb-1 tracking-wide">
                {currentItem.tamilName}
              </div>
            )}
            <h2 className="text-xl sm:text-2xl font-serif text-white font-medium leading-snug">
              {currentItem.title}
            </h2>

            <p className="text-xs sm:text-sm text-cafe-200/90 font-light mt-3 leading-relaxed">
              {currentItem.description}
            </p>

            {/* Pairing & Craft Details */}
            {currentItem.pairing && (
              <div className="mt-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-2.5 text-xs text-cafe-300">
                <Utensils className="w-4 h-4 text-copper-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">Suggested Pairing:</span> {currentItem.pairing}
                </div>
              </div>
            )}

            {currentItem.prepDetails && (
              <div className="mt-2.5 p-3.5 rounded-2xl bg-copper-500/10 border border-copper-500/20 flex items-start gap-2.5 text-xs text-copper-200">
                <Coffee className="w-4 h-4 text-copper-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-copper-300">Kitchen Craft:</span> {currentItem.prepDetails}
                </div>
              </div>
            )}

            {/* Tags */}
            {currentItem.tags && currentItem.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4">
                {currentItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] font-medium text-cafe-300 border border-white/5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Action CTA */}
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={handleWhatsAppInquiry}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-emerald-900/40 active:scale-98"
            >
              <MessageCircle className="w-4 h-4" />
              Inquire / Pre-Order via WhatsApp
            </button>
            <div className="text-center text-[11px] text-cafe-400/60 font-light">
              Freshly crafted daily at Suvaitham Cafe & Bakery
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnails Strip */}
      <div className="relative z-20 w-full max-w-7xl mx-auto pt-3 border-t border-white/10">
        <div
          ref={thumbScrollRef}
          className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none scroll-smooth"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => onNavigate(idx)}
              className={`relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                idx === currentIndex
                  ? 'border-copper-400 scale-105 shadow-lg shadow-copper-500/30'
                  : 'border-white/10 opacity-50 hover:opacity-100 hover:border-white/30'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
