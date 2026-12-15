'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Search, Star, Plus, Minus, Coffee, Sparkles } from 'lucide-react';
import { MENU_ITEMS, PriceOption, MenuItem } from '@/data/coffeeData';
import { useCart } from '@/context/CartContext';

export default function MenuSection() {
  const { addToCart, updateQuantity, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, PriceOption>>({});

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'hot-tea', label: 'Hot Tea & Milk' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'herbal-tea', label: 'Herbal Teas' },
    { id: 'puffs-rolls', label: 'Puffs, Samosa & Rolls' },
    { id: 'starters', label: 'Crispy Chicken & Manchuria' },
    { id: 'fried-rice-noodles', label: 'Fried Rice & Noodles' },
    { id: 'biryani', label: 'Biryani' },
    { id: 'sandwiches-maggi', label: 'Sandwiches & Maggi' },
    { id: 'snacks-panipuri', label: 'Pani Puri & Snacks' },
    { id: 'shakes-juices', label: 'Shakes & Juices' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' ? true : item.category === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tastingNotes.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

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

  return (
    <section id="menu" className="py-20 sm:py-24 bg-[#09090B] relative border-t border-[#22252D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#181A20] border border-[#FACC15]/30 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
            Official Café Menu
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-tight mb-4">
            Our Menu &amp; Specials
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Hot Tea &amp; Milk, Filter Coffee, Amog &amp; Herbal Flower Teas, Puffs, Starters, Fried Rice, Handi Dum Biryani, Pani Puri, and Thick Shakes.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="relative mb-6 sm:mb-8">
          <div className="flex sm:flex-wrap items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 sm:gap-2.5 py-1 justify-start sm:justify-center -mx-4 sm:mx-0 px-4 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#FACC15] text-[#09090B] shadow-[0_6px_20px_-4px_rgba(250,204,21,0.4)] scale-105'
                    : 'bg-[#181A20] text-[#D1D5DB] hover:bg-[#22252D] hover:text-[#FACC15] border border-[#2A2D36]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="sm:hidden text-center mt-1.5">
            <span className="text-[10px] text-[#9CA3AF] font-medium tracking-wide">
              ← Swipe categories →
            </span>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="max-w-md mx-auto mb-8 sm:mb-12">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#FACC15]" />
            <input
              type="text"
              placeholder="Search Amog Tea, Dum Tea, Biryani, Popcorn, Puff..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#16181E] rounded-full text-base sm:text-xs text-[#F9FAFB] placeholder-[#6B7280] border border-[#2C303A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15]"
            />
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#16181E] rounded-3xl border border-[#2A2D36] max-w-md mx-auto shadow-sm">
            <Coffee className="w-10 h-10 text-[#FACC15] mx-auto mb-3" />
            <p className="text-[#F9FAFB] font-bold mb-1">No items found</p>
            <p className="text-xs text-[#9CA3AF]">Try searching for &quot;Biryani&quot;, &quot;Tea&quot;, &quot;Amog&quot;, or &quot;Puff&quot;</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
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
                  className="bg-[#16181E] rounded-3xl p-4 sm:p-5 border border-[#2A2D36] hover:border-[#FACC15]/45 shadow-cafe hover:shadow-cafe-hover transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Image and Badges */}
                    <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 bg-[#0D0E12]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      {item.isPopular && (
                        <div className="absolute top-3 left-3 bg-[#09090B]/90 backdrop-blur-sm text-[#FACC15] border border-[#FACC15]/40 text-[10px] font-bold px-2.5 py-1 rounded-full shadow uppercase tracking-wider">
                          Bestseller
                        </div>
                      )}
                      {item.discountBadge && (
                        <div className="absolute top-3 right-3 bg-[#FACC15] text-[#09090B] text-[10px] font-black px-2.5 py-1 rounded-full shadow uppercase">
                          {item.discountBadge}
                        </div>
                      )}
                    </div>

                    {/* Title and Rating */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#F9FAFB] group-hover:text-[#FACC15] transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1 bg-[#22252D] border border-[#303440] px-2 py-0.5 rounded-lg shrink-0">
                        <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                        <span className="text-xs font-bold text-[#F9FAFB] tabular-nums">
                          {item.rating}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#9CA3AF] line-clamp-2 mb-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Price Options / Portion Pills */}
                    {item.priceOptions && item.priceOptions.length > 0 && (
                      <div className="mb-3">
                        <span className="text-[10px] font-bold uppercase text-[#9CA3AF] block mb-1.5">
                          Portion / Option:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.priceOptions.map((opt) => {
                            const isSelected = currentOption?.label === opt.label;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => handleSelectOption(item.id, opt)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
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
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="text-[10px] px-2.5 py-0.5 rounded-md bg-[#20232B] text-[#D1D5DB] border border-[#2D313C] font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price and Add button */}
                  <div className="pt-3 border-t border-[#2A2D36] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-[#9CA3AF] block">
                        {currentOption ? currentOption.label : 'Price'}
                      </span>
                      <span className="font-sans text-xl font-extrabold tabular-nums text-[#FACC15]">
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
                        className="px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all duration-200 shadow-sm active:scale-95 bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Tray</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
