import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory, FoodType } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge, FoodTypeDot } from '../components/ui/Badge';
import { formatCurrency } from '../utils/formatters';
import { Search, Sparkles, Filter, Check, Plus, Minus, X, Coffee } from 'lucide-react';
import { cn } from '../utils/cn';
import { useCart } from '../context/CartContext';

export interface MenuSectionProps {
  items: MenuItem[];
}

const CATEGORIES: ('All' | MenuCategory)[] = [
  'All',
  'Tea & Coffee',
  'South Indian Tiffin',
  'Evening Snacks (Bajji & Bonda)',
  'Bakery & Puffs',
  'Egg & Non-Veg',
  'Traditional Sweets & Cakes',
];

const POPULAR_SEARCH_TAGS = [
  'Filter Coffee',
  'Egg Puff',
  'Chicken Puff',
  'Onion Bajji',
  'Mysore Bonda',
  'Bun Parotta',
  'Ghee Podi Idli',
  'Cream Bun',
  'Mysore Pak'
];

type FoodTypeFilter = 'All' | FoodType;

export const MenuSection: React.FC<MenuSectionProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [foodTypeFilter, setFoodTypeFilter] = useState<FoodTypeFilter>('All');
  const { addToCart, decreaseQuantity, getItemQuantity } = useCart();

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    // If user starts typing, reset category to 'All' so search spans entire catalog
    if (val.trim() && selectedCategory !== 'All') {
      setSelectedCategory('All');
    }
  };

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag);
    setSelectedCategory('All');
    setFoodTypeFilter('All');
  };

  const filteredItems = useMemo(() => {
    const trimmedQuery = searchQuery.toLowerCase().trim();

    return items.filter(item => {
      // 1. If searching, search GLOBALLY across all items
      if (trimmedQuery) {
        const queryTerms = trimmedQuery.split(/\s+/);
        const searchableText = `${item.name} ${item.tamilName || ''} ${item.category} ${item.description} ${item.foodType} ${(item.dietary || []).join(' ')}`.toLowerCase();
        
        const matchesQuery = queryTerms.every(term => searchableText.includes(term));
        if (!matchesQuery) return false;
      } else {
        // Only apply category filter when NOT searching
        if (selectedCategory !== 'All' && item.category !== selectedCategory) {
          return false;
        }
      }

      // 2. Food Type Filter (Veg / Egg / Non-Veg)
      if (foodTypeFilter !== 'All') {
        if (item.foodType !== foodTypeFilter) return false;
      }

      return true;
    });
  }, [items, selectedCategory, searchQuery, foodTypeFilter]);

  return (
    <section id="menu" className="py-24 sm:py-32 relative bg-espresso-950/95 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Tamil Nadu Tea-Shop, Bakery & Tiffin Repertoire"
          title="The Complete Cafe & Bakery Menu"
          subtitle="Explore our authentic menu of brass davara filter coffee, cutting chai, oven-fresh puffs, 4 PM hot bajjis, and slow-fermented tiffin."
          align="center"
        />

        {/* ======================================================== */}
        {/* PREMIUM GLASSMORPHIC SEARCH BAR & FILTERS */}
        {/* ======================================================== */}
        <div className="flex flex-col gap-5 max-w-4xl mx-auto mb-14">
          
          {/* Glass Search Capsule */}
          <div className="relative w-full rounded-2xl sm:rounded-full bg-espresso-900/80 backdrop-blur-2xl border border-white/15 p-2 sm:p-2.5 shadow-2xl shadow-black/80 focus-within:border-copper-400/80 focus-within:shadow-[0_0_35px_-5px_rgba(226,135,67,0.3)] transition-all duration-300 flex items-center gap-3">
            {/* Left Icon Badge */}
            <div className="w-10 h-10 rounded-full bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-300 shrink-0 ml-1">
              <Search className="w-4 h-4 text-copper-400" />
            </div>

            {/* Input Field */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search any item (e.g. Egg Puff, Chicken Puff, Filter Coffee, Onion Bajji, Bun Parotta)..."
              className="flex-1 bg-transparent !bg-transparent text-white placeholder:text-cafe-300/60 text-sm sm:text-base font-sans font-normal focus:outline-none focus:ring-0 border-0 p-0 appearance-none selection:bg-copper-500 selection:text-espresso-950"
            />

            {/* Clear Button / Live Result Count */}
            <div className="flex items-center gap-2 pr-2 shrink-0">
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-cafe-200 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-[11px] text-cafe-400 font-mono border border-white/5">
                  <Coffee className="w-3 h-3 text-copper-400" /> {filteredItems.length} delicacies
                </span>
              )}
            </div>
          </div>

          {/* Quick Search Tag Suggestions */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-cafe-400">
            <span className="text-[11px] uppercase tracking-wider text-copper-400/90 font-semibold mr-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-copper-400" /> Popular:
            </span>
            {POPULAR_SEARCH_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-copper-500/20 hover:text-copper-300 text-cafe-300/80 border border-white/5 hover:border-copper-400/30 text-[11px] transition-all cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Horizontally Scrollable Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setSearchQuery('');
                }}
                className={cn(
                  "px-4 sm:px-5 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-300 select-none cursor-pointer",
                  selectedCategory === category && !searchQuery
                    ? "bg-copper-500 text-espresso-950 font-bold shadow-lg shadow-copper-500/30 scale-105"
                    : "glass-card text-cafe-300 hover:text-white hover:bg-white/10 border-white/5"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Food Type Switcher (Veg / Egg / Non-Veg) */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-cafe-400">
            <span className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-copper-400 font-semibold mr-1">
              <Filter className="w-3 h-3" /> Food Type:
            </span>
            
            {(['All', 'Veg', 'Egg', 'Non-Veg'] as const).map((type) => {
              const active = foodTypeFilter === type;
              return (
                <button
                  key={type}
                  onClick={() => setFoodTypeFilter(type)}
                  className={cn(
                    "px-3.5 py-1 rounded-full text-[11px] font-medium transition-all flex items-center gap-1.5 border cursor-pointer",
                    active
                      ? "bg-copper-500/20 text-copper-300 border-copper-400/50 shadow-sm font-semibold"
                      : "bg-transparent text-cafe-400/80 border-white/5 hover:border-white/15"
                  )}
                >
                  {type !== 'All' && <FoodTypeDot type={type} className="w-3 h-3" />}
                  {type === 'All' ? 'All Types' : type}
                  {active && <Check className="w-3 h-3 text-copper-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* MENU ITEMS GRID */}
        {/* ======================================================== */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-3xl max-w-xl mx-auto p-8 border-white/10 shadow-2xl">
            <Sparkles className="w-10 h-10 text-copper-400 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-serif text-white mb-2">No culinary items found</h3>
            <p className="text-sm text-cafe-300/80 font-light mb-6">
              We couldn't find any items matching "<span className="text-white font-medium">{searchQuery}</span>". Try clicking one of the popular tags above or reset filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setFoodTypeFilter('All');
              }}
              className="px-5 py-2 rounded-full bg-copper-500 text-espresso-950 text-xs font-bold hover:bg-copper-400 transition-colors shadow-md cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);

              return (
                <article
                  key={item.id}
                  className="glass-card p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row gap-5 items-start sm:items-center glass-card-hover border-white/5 hover:border-copper-400/30 shadow-xl"
                >
                  {/* Food Thumbnail Photo */}
                  <div className="w-full sm:w-36 h-44 sm:h-32 rounded-xl overflow-hidden bg-espresso-900 shrink-0 relative border border-white/10 shadow-md">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover brightness-95 hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {item.featured && (
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-copper-500 text-[9px] font-bold uppercase text-espresso-950 tracking-wider shadow">
                        ★ Signature
                      </span>
                    )}
                    <span className="absolute bottom-2 right-2">
                      <FoodTypeDot type={item.foodType} />
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="flex-1 min-w-0 w-full">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <div>
                        <div className="flex items-center gap-2">
                          <FoodTypeDot type={item.foodType} className="hidden sm:inline-flex" />
                          <h3 className="font-serif text-lg text-white font-medium group-hover:text-copper-300 transition-colors">
                            {item.name}
                          </h3>
                        </div>
                        {item.tamilName && (
                          <span className="text-[11px] text-cafe-400/80 font-sans block mt-0.5">
                            {item.tamilName}
                          </span>
                        )}
                      </div>
                      <span className="font-serif text-lg text-copper-300 font-bold shrink-0">
                        {formatCurrency(item.price)}
                      </span>
                    </div>

                    <p className="text-xs text-cafe-300/75 font-light leading-relaxed mb-3 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="surface" size="sm">
                          {item.category}
                        </Badge>
                        {item.dietary?.slice(0, 1).map((tag) => (
                          <Badge key={tag} variant="dietary" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Add to Tray Interactive Button */}
                      {qty === 0 ? (
                        <button
                          onClick={() => addToCart(item)}
                          className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-copper-500 hover:text-espresso-950 text-copper-300 border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
                          aria-label={`Add ${item.name} to tray`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-lg bg-copper-500 text-espresso-950 shadow-md font-bold">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="p-1.5 hover:bg-copper-600 rounded-l-lg transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono font-bold">
                            {qty}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            className="p-1.5 hover:bg-copper-600 rounded-r-lg transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
