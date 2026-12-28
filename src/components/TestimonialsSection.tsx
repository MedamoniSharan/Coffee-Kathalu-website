'use client';

import React from 'react';
import Image from 'next/image';
import { Star, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/coffeeData';

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#111216] relative border-t border-[#22252D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181A20] border border-[#FACC15]/30 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#FACC15]" />
            Community Love
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-tight mb-4">
            What Our Customers Say
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            From morning chai regulars to late-evening biryani lovers and college friends, here is why Warangal considers Coffee Kathalu their favorite hangout.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#181A20] rounded-3xl p-6 sm:p-8 border border-[#2A2D36] hover:border-[#FACC15]/45 shadow-cafe hover:shadow-cafe-hover transition-all duration-300 flex flex-col items-center text-center relative group hover:-translate-y-1.5"
            >
              {/* Customer Avatar Circle */}
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#FACC15] shadow-md mb-4 bg-[#09090B] img-fx-shine group-hover:scale-110 transition-transform duration-500">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name & Role */}
              <h3 className="font-serif text-lg font-bold text-[#F9FAFB] mb-0.5">
                {t.name}
              </h3>
              <p className="text-xs font-semibold text-[#FACC15] mb-4">
                {t.role}
              </p>

              {/* Quote */}
              <p className="text-xs sm:text-sm text-[#D1D5DB] italic leading-relaxed mb-6 flex-1">
                &ldquo;{t.comment}&rdquo;
              </p>

              {/* Date & 5 Yellow Gold Stars */}
              <div className="pt-4 border-t border-[#2A2D36] w-full flex flex-col items-center gap-2">
                <span className="text-[11px] text-[#9CA3AF] font-medium tracking-wide tabular-nums">
                  {t.date}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FACC15] text-[#FACC15]"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
