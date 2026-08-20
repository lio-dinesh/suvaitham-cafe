import React, { useState, useMemo } from 'react';
import { GalleryItem } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Lightbox } from '../components/ui/Lightbox';
import { Maximize2, Sparkles } from 'lucide-react';
import { cn } from '../utils/cn';

export interface GallerySectionProps {
  items: GalleryItem[];
}

const GALLERY_CATEGORIES = [
  'All',
  'Filter Coffee & Chai',
  'Freshly Fried',
  'South Indian Tiffin',
  'Artisan Atmosphere',
] as const;

export const GallerySection: React.FC<GallerySectionProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter(item => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <section id="gallery" className="py-24 sm:py-32 relative bg-espresso-950/90 border-t border-white/5 overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-copper-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Visual Immersion"
          title="The Sanctuary in Frames"
          subtitle="A sensory glimpse into the brass davara pours, sizzling 4 PM bajjis, and serene teakwood ambiance of ANANYA."
          align="center"
        />

        {/* Category Filters */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-300 select-none",
                selectedCategory === cat
                  ? "bg-copper-500 text-espresso-950 font-semibold shadow-lg shadow-copper-500/25 scale-105"
                  : "glass-card text-cafe-300 hover:text-white hover:bg-white/10 border-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid (Editorial Masonry) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              className={cn(
                "group relative rounded-3xl overflow-hidden cursor-pointer bg-espresso-900 border border-white/10 glass-card-hover shadow-xl",
                item.aspectRatio === 'wide' ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-square'
              )}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                loading="lazy"
              />

              {/* Dark Hover Overlay & Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/95 via-espresso-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <div className="self-end">
                  <div className="p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-copper-400 uppercase tracking-widest mb-1">
                    <Sparkles className="w-3 h-3" />
                    {item.category}
                  </div>
                  <h3 className="font-serif text-lg text-white font-medium">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-xs text-cafe-300/80 font-light mt-1 line-clamp-2">
                      {item.caption}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNavigate={(newIdx) => setActiveLightboxIndex(newIdx)}
      />
    </section>
  );
};
