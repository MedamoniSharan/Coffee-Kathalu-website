'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Sparkles, Clock, Flame, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { MENU_ITEMS } from '@/data/coffeeData';

export default function TodaysSpecial() {
  const { addToCart } = useCart();
  const specialItem = MENU_ITEMS.find((m) => m.id === 'cof-6') || MENU_ITEMS[0]; // Cappuccino ₹80

  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 5, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-[#111216] relative border-t border-[#22252D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#0B0C0F] via-[#171920] to-[#0A0A0D] text-white shadow-2xl border border-[#FACC15]/25">
          {/* Background Ambient Coffee Steam */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <Image
              src="/todays-special-luxury.jpg"
              alt="Coffee Ambiance"
              fill
              className="object-cover"
            />
          </div>

          {/* Radial yellow-gold glow */}
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-[#FACC15]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 px-5 py-10 sm:px-12 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#1E2028] border border-[#FACC15]/40 text-[#FACC15] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FACC15]" />
                <span>Today’s Special Brew</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-[1.06] mb-3 sm:mb-4">
                Coffee Time
              </h2>

              <p className="text-[#D1D5DB] text-sm sm:text-lg max-w-lg mb-6 sm:mb-8 leading-relaxed">
                Experience our artisan double-shot Cappuccino crowned with velvety micro-foam, or classic Dum Chai &amp; Filter Coffee brewed fresh daily. Pair it with crispy puffs or our Chicken Dum Biryani.
              </p>

              {/* Countdown Timer */}
              <div className="mb-6 sm:mb-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D1D5DB] uppercase tracking-wider">
                  <Clock className="w-4 h-4 text-[#FACC15]" />
                  <span>Closing at 10:00 PM:</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="bg-[#1E2028] border border-[#323642] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-center">
                    <span className="font-sans text-sm sm:text-base font-bold tabular-nums text-[#FACC15]">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] block text-[#9CA3AF] uppercase">hrs</span>
                  </div>
                  <span className="text-white/40 font-bold">:</span>
                  <div className="bg-[#1E2028] border border-[#323642] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-center">
                    <span className="font-sans text-sm sm:text-base font-bold tabular-nums text-[#FACC15]">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] block text-[#9CA3AF] uppercase">min</span>
                  </div>
                  <span className="text-white/40 font-bold">:</span>
                  <div className="bg-[#1E2028] border border-[#323642] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-center">
                    <span className="font-sans text-sm sm:text-base font-bold tabular-nums text-[#FACC15]">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] block text-[#9CA3AF] uppercase">sec</span>
                  </div>
                </div>
              </div>

              {/* Order Special Button & Price */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 w-full sm:w-auto">
                <div className="flex items-baseline gap-2">
                  <span className="font-sans text-3xl sm:text-4xl font-extrabold tabular-nums text-[#FACC15]">
                    ₹{specialItem.price}
                  </span>
                  <span className="text-sm sm:text-base text-[#6B7280] line-through font-semibold tabular-nums">
                    ₹120
                  </span>
                </div>

                <button
                  onClick={() => addToCart(specialItem, 1, specialItem.priceOptions ? specialItem.priceOptions[0] : undefined)}
                  className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold tracking-wider uppercase transition-all duration-200 shadow-[0_8px_24px_-6px_rgba(250,204,21,0.45)] flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                >
                  <span>Order Special Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Hero Visual */}
            <div className="lg:col-span-5 relative flex justify-center w-full">
              <div className="relative w-full max-w-[290px] sm:max-w-[340px] aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-[#FACC15]/40 group img-fx-shine">
                <Image
                  src="/todays-special-luxury.jpg"
                  alt="Today's Special: Coffee Time at Coffee Kathalu"
                  fill
                  className="object-cover img-fx-kenburns group-hover:scale-110 group-hover:brightness-105 transition-all duration-700"
                />

                {/* Golden Yellow Stamp */}
                <div className="absolute top-4 right-4 bg-[#FACC15] text-[#09090B] w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-xl border-2 border-[#09090B]/20 transform rotate-12 hover:rotate-0 transition-transform">
                  <span className="font-sans text-xl font-black leading-none tabular-nums">50%</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider mt-0.5">Special</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#09090B]/90 backdrop-blur-md p-3.5 rounded-2xl border border-[#FACC15]/30 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#F9FAFB]">Coffee Kathalu Reserve</p>
                    <p className="text-[11px] text-[#FACC15] font-medium">Rangashaipet, Warangal</p>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#FACC15]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
