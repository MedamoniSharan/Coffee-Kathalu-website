'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Search, Star, Plus, Minus, Coffee, Sparkles, ChevronRight, ChevronUp } from 'lucide-react';
import { MENU_ITEMS, PriceOption, MenuItem } from '@/data/coffeeData';
import { useCart } from '@/context/CartContext';

interface CategoryDef {
  id: MenuItem['category'];
  label: string;
  subtitle: string;
}

const MENU_CATEGORIES: CategoryDef[] = [
  { id: 'hot-tea', label: 'Hot Tea', subtitle: 'Slow Dum Chai, Kadak & Spiced Teas' },
  { id: 'hot-milk', label: 'Hot Milk', subtitle: 'Farm Hot Milk, Miryala Milk, Boost & Horlicks' },
  { id: 'coffee', label: 'Coffee', subtitle: 'Filter Coffee, Bellam, Shonti & Espresso' },
  { id: 'herbal-tea', label: 'Herbal Teas', subtitle: 'Amora, Amog & Natural Flower Infusions' },
  { id: 'snacks', label: 'Snacks', subtitle: 'Pani Puri, Samosa, Gaare, Cutlet & Fries' },
  { id: 'puffs-rolls', label: 'Puffs & Rolls', subtitle: 'Flaky Bakery Puffs & Grilled Kathi Rolls' },
  { id: 'sandwiches-maggi', label: 'Sandwiches & Maggi', subtitle: 'Cheese Toasties, Maggi & Omelettes' },
  { id: 'starters', label: 'Crispy Starters', subtitle: 'Wings, Popcorn, Chicken 65 & Manchuria' },
  { id: 'fried-rice-noodles', label: 'Fried Rice & Noodles', subtitle: 'Wok-Tossed Basmati Rice & Hakka Noodles' },
  { id: 'biryani', label: 'Biryani', subtitle: 'Slow Dum Handi Chicken, Egg & Paneer Biryani' },
  { id: 'shakes-juices', label: 'Shakes & Juices', subtitle: 'Thick Milkshakes & Sparkling Coolers' },
];

export default function MenuSection() {
  const { addToCart, updateQuantity, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, PriceOption>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' ? true : item.category === selectedCategory;

      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.tastingNotes.some((t) => t.toLowerCase().includes(q));

      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const itemsByCategory = useMemo(() => {
    const map: Record<string, MenuItem[]> = {};
    for (const cat of MENU_CATEGORIES) {
      map[cat.id] = [];
    }
    for (const item of MENU_ITEMS) {
      if (map[item.category]) {
        map[item.category].push(item);
      }
    }
    return map;
  }, []);

  const handleSelectOption = (itemId: string, opt: PriceOption) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [itemId]: opt,
    }));
  };

  const getEffectiveOption = (item: MenuItem): PriceOption | undefined => {
    if (selectedOptions[item.id]) return selectedOptions[item.id];
    if (item.priceOptions && item.priceOptions.length > 0) return item.priceOptions[0];
    return undefined;
  };

  const toggleExpandSection = (catId: string) => {
    setExpandedSections((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const renderMenuCard = (item: MenuItem, isCompactRail = false) => {
    const currentOption = getEffectiveOption(item);
    const currentPrice = currentOption ? currentOption.price : item.price;
    const cartItem = cart.find(
      (c) =>
        c.item.id === item.id &&
        c.selectedOption?.label === currentOption?.label
    );
    const inCart = !!cartItem;

    return (
      <div
        key={item.id}
        className={`bg-[#16181E] rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 border border-[#2A2D36] hover:border-[#FACC15]/55 shadow-cafe hover:shadow-cafe-hover transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
          isCompactRail ? 'w-[272px] sm:w-auto shrink-0 snap-start' : ''
        }`}
      >
        <div>
          {/* Image with Smooth Motion & Luminous Shine Effect */}
          <div className="relative w-full h-40 sm:h-44 rounded-xl sm:rounded-2xl overflow-hidden mb-3.5 bg-[#0D0E12] img-fx-shine border border-white/5 group-hover:border-[#FACC15]/35 transition-colors">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover img-fx-kenburns group-hover:scale-110 group-hover:brightness-105 transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none" />
            {item.isPopular && (
              <div className="absolute top-2.5 left-2.5 z-10 bg-[#09090B]/90 backdrop-blur-sm text-[#FACC15] border border-[#FACC15]/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow uppercase tracking-wider">
                Bestseller
              </div>
            )}
            {item.discountBadge && (
              <div className="absolute top-2.5 right-2.5 z-10 bg-[#FACC15] text-[#09090B] text-[10px] font-black px-2.5 py-0.5 rounded-full shadow uppercase">
                {item.discountBadge}
              </div>
            )}
          </div>

          {/* Title and Rating */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                {item.categoryLabel}
              </span>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#F9FAFB] group-hover:text-[#FACC15] transition-colors leading-snug">
                {item.name}
              </h3>
            </div>
            <div className="flex items-center gap-1 bg-[#22252D] border border-[#303440] px-2 py-0.5 rounded-lg shrink-0">
              <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" />
              <span className="text-xs font-bold text-[#F9FAFB] tabular-nums">
                {item.rating}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-[#9CA3AF] line-clamp-2 mb-2.5 leading-relaxed">
            {item.description}
          </p>

          {/* Price Options / Portion Pills */}
          {item.priceOptions && item.priceOptions.length > 0 && (
            <div className="mb-2.5">
              <div className="flex flex-wrap gap-1.5">
                {item.priceOptions.map((opt) => {
                  const isSelected = currentOption?.label === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelectOption(item.id, opt)}
                      className={`px-2 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FACC15] text-[#09090B] shadow-sm'
                          : 'bg-[#22252D] text-[#D1D5DB] hover:bg-[#2E323D] border border-[#323642]'
                      }`}
                    >
                      {opt.label} <span className="opacity-90 tabular-nums">₹{opt.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tasting Notes Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tastingNotes.slice(0, 3).map((note) => (
              <span
                key={note}
                className="text-[10px] px-2 py-0.5 rounded-md bg-[#20232B] text-[#D1D5DB] border border-[#2D313C] font-medium"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Price and Add button */}
        <div className="pt-2.5 border-t border-[#2A2D36] flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#9CA3AF] block">
              {currentOption ? currentOption.label : 'Price'}
            </span>
            <span className="font-sans text-lg sm:text-xl font-extrabold tabular-nums text-[#FACC15]">
              ₹{currentPrice}
            </span>
          </div>

          {inCart ? (
            <div className="flex items-center gap-2 bg-[#22252D] rounded-full px-3 py-1.5 border border-[#FACC15]/40 shadow-sm">
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity - 1, currentOption?.label)}
                className="p-0.5 text-[#F9FAFB] hover:text-[#FACC15] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-black text-[#FACC15] px-1 min-w-4 text-center tabular-nums">
                {cartItem.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity + 1, currentOption?.label)}
                className="p-0.5 text-[#F9FAFB] hover:text-[#FACC15] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(item, 1, currentOption)}
              className="px-3.5 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all duration-200 shadow-sm active:scale-95 bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  const isGroupedMode = selectedCategory === 'all' && searchQuery.trim() === '';

  return (
    <section id="menu" className="py-16 sm:py-20 bg-[#09090B] relative border-t border-[#22252D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#181A20] border border-[#FACC15]/30 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
            Official Café Menu
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-tight mb-3">
            Our Menu &amp; Specials
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Organized by Hot Tea, Hot Milk, Coffee, Herbal Teas, Snacks, Puffs &amp; Rolls, Starters, Rice, Biryani &amp; Shakes.
          </p>
        </div>

        {/* Divided Categories Tab Bar */}
        <div className="relative mb-6">
          <div className="flex sm:flex-wrap items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 py-1 justify-start sm:justify-center -mx-4 sm:mx-0 px-4 sm:px-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 flex items-center gap-1.5 ${
                selectedCategory === 'all'
                  ? 'bg-[#FACC15] text-[#09090B] shadow-[0_6px_20px_-4px_rgba(250,204,21,0.4)]'
                  : 'bg-[#181A20] text-[#D1D5DB] hover:bg-[#22252D] hover:text-[#FACC15] border border-[#2A2D36]'
              }`}
            >
              <span>All Sections</span>
              <span className="opacity-75 text-[10px] tabular-nums">({MENU_ITEMS.length})</span>
            </button>

            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-[#FACC15] text-[#09090B] shadow-[0_6px_20px_-4px_rgba(250,204,21,0.4)]'
                    : 'bg-[#181A20] text-[#D1D5DB] hover:bg-[#22252D] hover:text-[#FACC15] border border-[#2A2D36]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="opacity-70 text-[10px] tabular-nums">({categoryCounts[cat.id] || 0})</span>
              </button>
            ))}
          </div>
          <div className="sm:hidden text-center mt-1">
            <span className="text-[10px] text-[#9CA3AF] font-medium tracking-wide">
              ← Tap any category or swipe each section →
            </span>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="max-w-md mx-auto mb-8 sm:mb-10">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#FACC15]" />
            <input
              type="text"
              placeholder="Search Hot Milk, Tea, Snacks, Biryani, Puff..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#16181E] rounded-full text-base sm:text-xs text-[#F9FAFB] placeholder-[#6B7280] border border-[#2C303A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15]"
            />
          </div>
        </div>

        {/* Compact Divided Section View (Default) OR Filtered Grid */}
        {isGroupedMode ? (
          <div className="space-y-10 sm:space-y-12">
            {MENU_CATEGORIES.map((cat) => {
              const items = itemsByCategory[cat.id] || [];
              if (items.length === 0) return null;
              const isExpanded = !!expandedSections[cat.id];
              const desktopVisible = isExpanded ? items : items.slice(0, 3);

              return (
                <div
                  key={cat.id}
                  className="bg-[#111216]/75 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#22252D]"
                >
                  {/* Divided Category Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#22252D]">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F9FAFB]">
                          {cat.label}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/30 text-[10px] font-bold tabular-nums">
                          {items.length} items
                        </span>
                      </div>
                      <p className="text-xs text-[#9CA3AF] mt-0.5">{cat.subtitle}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {items.length > 3 && (
                        <button
                          onClick={() => toggleExpandSection(cat.id)}
                          className="hidden md:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#181A20] hover:bg-[#FACC15] text-[#FACC15] hover:text-[#09090B] border border-[#FACC15]/35 text-xs font-bold transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Show Less' : `Show All (${items.length})`}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedCategory(cat.id)}
                        className="md:hidden inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#181A20] text-[#FACC15] border border-[#FACC15]/35 text-[11px] font-bold cursor-pointer"
                      >
                        <span>View All</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Mobile: Compact Horizontal Swipe Strip (keeps page short!) */}
                  <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-1 px-1 no-scrollbar">
                    {items.map((item) => renderMenuCard(item, true))}
                  </div>

                  {/* Desktop: Compact 3-Card Row (expandable on demand) */}
                  <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {desktopVisible.map((item) => renderMenuCard(item, false))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#16181E] rounded-3xl border border-[#2A2D36] max-w-md mx-auto shadow-sm">
            <Coffee className="w-10 h-10 text-[#FACC15] mx-auto mb-3" />
            <p className="text-[#F9FAFB] font-bold mb-1">No items found</p>
            <p className="text-xs text-[#9CA3AF]">Try searching for &quot;Biryani&quot;, &quot;Hot Milk&quot;, &quot;Amog&quot;, or &quot;Snacks&quot;</p>
          </div>
        ) : (
          <div>
            {selectedCategory !== 'all' && (
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#22252D]">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FACC15]">
                  {MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Menu'} ({filteredItems.length})
                </h3>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-bold text-[#D1D5DB] hover:text-[#FACC15] underline underline-offset-4 cursor-pointer"
                >
                  Back to All Sections
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item) => renderMenuCard(item, false))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
