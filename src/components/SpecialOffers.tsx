'use client';

import React from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { Sparkles, ShoppingBag, Check, ArrowRight } from 'lucide-react';
import { SPECIAL_OFFERS, MenuItem } from '@/data/coffeeData';
import { useCart } from '@/context/CartContext';

export default function SpecialOffers() {
  const { addToCart, cart } = useCart();

  const handleAvail = (item: MenuItem, e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    try {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { x, y },
        colors: ['#FACC15', '#EAB308', '#FFFFFF', '#27272A'],
      });
    } catch {
      // ignore
    }

    addToCart(item, 1, item.priceOptions ? item.priceOptions[0] : undefined);
  };

  return (
    <section id="offers" className="py-20 sm:py-24 bg-[#111216] relative overflow-hidden border-t border-[#22252D]">
      {/* Decorative Subtle Yellow Ambient Glow */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-[#FACC15]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E2028] border border-[#FACC15]/30 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
            Signature Daily Specials
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-tight mb-4">
            Signature Daily Specials
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Handcrafted Kadak Chai, Signature Amog Tea, crispy Chicken Popcorn, and authentic Chicken Dum Biryani prepared fresh every day.
          </p>
        </div>

        {/* Offers Grid: Sleek Charcoal & Gold Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPECIAL_OFFERS.slice(0, 4).map((item) => {
            const inCart = cart.some((c) => c.item.id === item.id);

            return (
              <div
                key={item.id}
                className="bg-[#181A20] rounded-3xl overflow-hidden border border-[#2A2D36] hover:border-[#FACC15]/50 shadow-cafe hover:shadow-cafe-hover transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
              >
                {/* Image Showcase */}
                <div className="relative w-full aspect-[4/3] bg-[#0F1014] overflow-hidden img-fx-shine">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover img-fx-kenburns group-hover:scale-110 group-hover:brightness-105 transition-all duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

                  {/* Golden Yellow Discount Badge */}
                  <div className="absolute top-3 right-3 bg-[#FACC15] text-[#09090B] text-[10px] font-black px-3 py-1 rounded-full shadow-md tracking-wider uppercase">
                    {item.discountBadge}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FACC15] block mb-1">
                      {item.categoryLabel}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FACC15] transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] line-clamp-2 mb-4 leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {/* Tasting notes */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tastingNotes.slice(0, 2).map((note) => (
                        <span
                          key={note}
                          className="text-[10px] px-2.5 py-0.5 rounded-md bg-[#22252D] text-[#D1D5DB] border border-[#303440] font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Avail Button */}
                  <div className="pt-3 border-t border-[#2A2D36] flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-sans text-2xl font-extrabold tabular-nums text-[#FACC15]">
                          ₹{item.price}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-[#6B7280] line-through font-medium tabular-nums">
                            ₹{item.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleAvail(item, e)}
                      className={`py-2 px-4 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 shadow-sm cursor-pointer ${
                        inCart
                          ? 'bg-[#272A34] text-[#FACC15] border border-[#FACC15]/50'
                          : 'bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] hover:shadow-md'
                      } active:scale-95`}
                    >
                      {inCart ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FACC15] hover:text-[#FDE047] transition-colors"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
