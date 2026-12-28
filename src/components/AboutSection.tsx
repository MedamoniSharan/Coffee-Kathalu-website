'use client';

import React from 'react';
import Image from 'next/image';
import { Award, CheckCircle, Users, Clock, MapPin, Phone } from 'lucide-react';
import { CAFE_INFO } from '@/data/coffeeData';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#111216] relative overflow-hidden border-t border-[#22252D]">
      {/* Subtle Ambient Glow */}
      <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-56 h-56 bg-[#FACC15]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Authentic Shop Original Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[28px] overflow-hidden shadow-2xl border-2 border-[#FACC15]/45 aspect-[4/3] group bg-[#09090B] img-fx-shine">
              <Image
                src={CAFE_INFO.storefrontImage}
                alt="Coffee Kathalu Original Storefront - Rangashaipet, Warangal"
                fill
                className="object-cover img-fx-kenburns group-hover:scale-110 group-hover:brightness-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              {/* Clean Top-Right Hours Badge (does not overlap caption text!) */}
              <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 bg-[#09090B]/90 backdrop-blur-md text-[#F9FAFB] px-3 sm:px-4 py-2 rounded-xl sm:rounded-2xl shadow-xl border border-[#FACC15]/40 flex items-center gap-2">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#FACC15] shrink-0" />
                <div>
                  <p className="font-sans text-xs sm:text-sm font-extrabold tabular-nums text-[#FACC15] leading-tight">
                    7 AM – 10 PM
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#D1D5DB]">Open Daily</p>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#FACC15] text-[#09090B] text-[10px] font-extrabold uppercase tracking-wider mb-2">
                  19-6-288/1, Rangashaipet, Warangal
                </span>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#F9FAFB]">
                  Coffee Kathalu Café Storefront
                </p>
                <p className="text-xs text-[#D1D5DB] mt-1 font-telugu">
                  &quot;Every cup has a story... ప్రతి కప్పుది ఓ కథే...&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: About Us Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181A20] border border-[#FACC15]/30 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3">
              <Users className="w-3.5 h-3.5 text-[#FACC15]" />
              Our Story &amp; Heritage
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-tight mb-5">
              About Coffee Kathalu
            </h2>

            <p className="text-base text-[#D1D5DB] leading-relaxed mb-4 font-normal">
              Located at <strong className="font-semibold text-[#FACC15]">Rangashaipet, Warangal</strong>, <strong className="font-semibold text-[#F9FAFB]">Coffee Kathalu</strong> is born from the belief that life’s finest moments happen when people come together over a steaming beverage. In Telugu, <em>&quot;Kathalu&quot;</em> translates to <em>stories</em> — and our café is a welcoming space where laughter, friendships, and conversations spark naturally.
            </p>

            <p className="text-sm text-[#9CA3AF] leading-relaxed mb-6">
              Whether you drop by at 7 AM for freshly brewed Filter Coffee and slow-dum Chai, explore our Amog, Amora, and floral Herbal Teas, or gather with friends for crispy Puffs, Chicken Starters, Handi Dum Biryani, and Thick Shakes, every dish is prepared fresh with genuine warmth.
            </p>

            {/* Quick Details Box */}
            <div className="w-full bg-[#181A20] rounded-2xl p-4 border border-[#2A2D36] mb-6 space-y-2.5 text-xs text-[#D1D5DB]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span className="font-semibold text-[#F9FAFB]">{CAFE_INFO.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>Monday to Sunday: <strong className="text-[#FACC15]">7:00 AM – 10:00 PM</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>Direct Contact: <strong className="text-[#F9FAFB] tabular-nums">+91 {CAFE_INFO.phone}</strong></span>
              </div>
            </div>

            {/* 5 Service offerings */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-8 w-full">
              {['Artisan Teas', 'Specialty Coffee', 'Crispy Fast Food', 'Thick Milkshakes', 'Fresh Juices & Biryani'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
                  <span className="text-xs font-semibold text-[#E5E7EB]">{item}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="px-7 py-3 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
              >
                Visit Our Store
              </a>
              <a
                href="#menu"
                className="px-7 py-3 rounded-full border border-[#343846] text-[#F9FAFB] hover:border-[#FACC15] hover:text-[#FACC15] text-xs font-bold uppercase tracking-wider transition-all duration-200"
              >
                Explore Menu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
