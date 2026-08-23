import React, { useState, useMemo } from 'react';
import { GalleryItem, GalleryCategory } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Lightbox } from '../components/ui/Lightbox';
import { Maximize2, Sparkles, Search, X, RotateCcw, UtensilsCrossed } from 'lucide-react';
import { FoodTypeDot } from '../components/ui/Badge';
import { cn } from '../utils/cn';

export interface GallerySectionProps {
  items: GalleryItem[];
}

const GALLERY_CATEGORIES: { key: GalleryCategory; label: string }[] = [
  { key: 'All', label: 'All Photos' },
  { key: 'Tea & Coffee', label: '☕ Tea & Filter Kaapi' },
  { key: 'Bajji & Bonda', label: '🔥 4 PM Bajji & Snacks' },
  { key: 'South Indian Tiffin', label: '🥞 Tiffin & Dosa' },
  { key: 'Bakery Items', label: '🥐 Bakery & Fresh Puffs' },
  { key: 'Sweets & Desserts', label: '🍯 Sweets & Treats' },
  { key: 'Cafe Atmosphere', label: '🏛 Cafe Sanctuary' },
];

export const GallerySection: React.FC<GallerySectionProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [selectedDietary, setSelectedDietary] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: items.length };
    items.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [items]);

  // Filter items by category, dietary type, and search query
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesDietary =
        selectedDietary === 'All' ||
        (selectedDietary === 'Veg' && item.foodType === 'Veg') ||
        (selectedDietary === 'Non-Veg' && item.foodType === 'Non-Veg') ||
        (selectedDietary === 'Egg' && item.foodType === 'Egg') ||
        (selectedDietary === 'Beverage' && item.foodType === 'Beverage');

      const matchesSearch =
        !searchQuery.trim() ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.tamilName && item.tamilName.includes(searchQuery)) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.combo && item.combo.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [items, selectedCategory, selectedDietary, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedDietary('All');
    setSearchQuery('');
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 relative bg-espresso-950/95 border-t border-white/5 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-copper-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Authentic Visual Story"
          title="The Sanctuary in Frames"
          subtitle="From early morning Kumbakonam brass kaapi pours to 4 PM sizzling onion bajjis and oven-fresh bakery puffs — experience the living heritage of Suvaitham."
          align="center"
        />

        {/* Search Bar & Secondary Dietary Filter Bar */}
        <div className="max-w-4xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Live Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-cafe-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, bajjis, puffs, kaapi..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full text-xs bg-espresso-900/80 border border-white/10 text-white placeholder-cafe-400/60 focus:outline-none focus:border-copper-400 focus:ring-2 focus:ring-copper-500/20 transition-all backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-cafe-400 hover:text-white p-0.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Dietary Segment Filters */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-espresso-900/70 border border-white/10 backdrop-blur-md overflow-x-auto max-w-full">
            {[
              { id: 'All', label: 'All Types' },
              { id: 'Veg', label: '🟢 Pure Veg' },
              { id: 'Non-Veg', label: '🔴 Non-Veg' },
              { id: 'Egg', label: '🟡 Egg' },
              { id: 'Beverage', label: '☕ Beverages' },
            ].map((diet) => (
              <button
                key={diet.id}
                onClick={() => setSelectedDietary(diet.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 select-none",
                  selectedDietary === diet.id
                    ? "bg-copper-500/20 text-copper-300 font-semibold border border-copper-400/40 shadow-sm"
                    : "text-cafe-300 hover:text-white hover:bg-white/5"
                )}
              >
                {diet.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills with Item Counts */}
        <div className="relative mb-10">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 scrollbar-none scroll-smooth">
            {GALLERY_CATEGORIES.map((cat) => {
              const count = categoryCounts[cat.key] || 0;
              const isActive = selectedCategory === cat.key;
              if (count === 0 && cat.key !== 'All') return null;

              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={cn(
                    "group flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-300 select-none shrink-0",
                    isActive
                      ? "bg-gradient-to-r from-copper-500 to-amber-600 text-espresso-950 font-bold shadow-lg shadow-copper-500/25 scale-105 border border-amber-300/40"
                      : "bg-espresso-900/60 hover:bg-espresso-800/80 text-cafe-300 hover:text-white border border-white/10 hover:border-white/20 backdrop-blur-md"
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none transition-colors",
                      isActive
                        ? "bg-espresso-950/20 text-espresso-950 font-bold"
                        : "bg-white/10 text-cafe-300 group-hover:bg-white/20 group-hover:text-white"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter / Active Filter Bar */}
        {(selectedCategory !== 'All' || selectedDietary !== 'All' || searchQuery) && (
          <div className="flex items-center justify-between text-xs text-cafe-400 mb-6 px-2">
            <div>
              Showing <span className="text-copper-400 font-semibold">{filteredItems.length}</span> authentic photos
              {selectedCategory !== 'All' && <span> in <strong className="text-white">{selectedCategory}</strong></span>}
              {selectedDietary !== 'All' && <span> ({selectedDietary})</span>}
              {searchQuery && <span> matching "<em>{searchQuery}</em>"</span>}
            </div>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-copper-400 hover:text-copper-300 transition-colors font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              Reset filters
            </button>
          </div>
        )}

        {/* Curated Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-espresso-900/40 border border-white/10 backdrop-blur-md p-8">
            <UtensilsCrossed className="w-12 h-12 text-copper-400/60 mx-auto mb-4" />
            <h3 className="text-lg font-serif text-white font-medium">No matching gallery photos</h3>
            <p className="text-xs text-cafe-300/80 mt-1 max-w-md mx-auto">
              We couldn't find any photos matching your current filter.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 px-5 py-2.5 rounded-full bg-copper-500 text-espresso-950 font-semibold text-xs transition-all hover:bg-copper-400"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => {
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveLightboxIndex(index)}
                  className="group relative rounded-3xl overflow-hidden cursor-pointer bg-espresso-900/80 border border-white/10 hover:border-copper-400/40 shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-copper-950/40 aspect-[4/3]"
                >
                  {/* Food Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                    loading="lazy"
                  />

                  {/* Persistent Badges on Top */}
                  <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
                    <FoodTypeDot type={item.foodType} className="shadow-md" />
                    {item.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/90 text-espresso-950 shadow-md backdrop-blur-md">
                        <Sparkles className="w-2.5 h-2.5" />
                        Signature
                      </span>
                    )}
                  </div>

                  {item.combo && (
                    <div className="absolute top-3.5 right-3.5 z-10">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-espresso-950/80 text-copper-300 border border-copper-400/40 backdrop-blur-md shadow-md">
                        ⭐ {item.combo}
                      </span>
                    </div>
                  )}

                  {/* Glassmorphic Gradient Overlay & Details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/95 via-espresso-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 sm:p-6 flex flex-col justify-between backdrop-blur-[2px]">
                    <div className="self-end">
                      <div className="p-2 rounded-full bg-white/15 hover:bg-copper-500 hover:text-espresso-950 backdrop-blur-md text-white transition-colors shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      {item.tamilName && (
                        <div className="text-xs font-serif font-medium text-copper-300/90 mb-0.5 tracking-wide">
                          {item.tamilName}
                        </div>
                      )}
                      <h3 className="font-serif text-base sm:text-lg text-white font-medium leading-snug">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-xs text-cafe-200/80 font-light mt-1 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                      {item.pairing && (
                        <div className="mt-2 text-[11px] text-copper-300/90 font-medium flex items-center gap-1 truncate">
                          <UtensilsCrossed className="w-3 h-3 shrink-0" />
                          <span>{item.pairing}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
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
