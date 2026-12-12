'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Coffee, Clock, Phone, Sparkles, Flame, CheckCircle2, MessageSquare, Store } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { MENU_ITEMS, SPECIAL_OFFERS, CAFE_INFO } from '@/data/coffeeData';

export default function HeroSection() {
  const { addToCart, setIsReservationOpen } = useCart();
  const [activeVisual, setActiveVisual] = useState<'ritual' | 'store'>('ritual');
  const featuredOffer = MENU_ITEMS.find((m) => m.id === 'cof-1') || SPECIAL_OFFERS[1]; // Signature Coffee

  return (
    <section id="home" className="relative pt-24 sm:pt-32 pb-16 sm:pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Glowing Lights */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-orange-200/25 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Subtle Coffee Bean Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none select-none bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 15c-5 0-9 4-9 9 0 7 9 16 9 16s9-9 9-16c0-5-4-9-9-9zm0 14c-1.5 0-2.5-3-2.5-5s1-3 2.5-3 2.5 1 2.5 3-1 5-2.5 5z' fill='%234A2818' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Sleek Official Master Banner Header */}
        <div className="mb-8 sm:mb-12 rounded-2xl sm:rounded-3xl overflow-hidden bg-black p-2 sm:p-3.5 border border-[#3E2317] shadow-cafe max-w-4xl mx-auto group hover:border-[#D89255]/50 transition-all duration-300">
          <div className="relative w-full aspect-[1024/163]">
            <Image
              src={CAFE_INFO.logoBanner}
              alt="Coffee Kathalu Official Logo Banner"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Bold Modern Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Live Status Pill */}
            <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F5ECE1] border border-[#E8D8C8] text-[#4A2818] text-[11px] sm:text-xs font-bold shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
                <span>Brewing Live at Rangashaipet</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#4A2818] text-[#FAF6F0] text-[11px] sm:text-xs font-bold shadow-sm">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5A967]" />
                <span>Open 7:00 AM – 10:00 PM Daily</span>
              </div>
            </div>

            {/* Main Headline with Refined Editorial Typography */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-bold tracking-[-0.02em] text-[#24130B] leading-[1.08] mb-3 sm:mb-4">
              Every Cup Has <br />
              <span className="text-[#C27A45] italic font-semibold">A Story To Tell...</span>
            </h1>

            {/* Telugu Subtitle */}
            <p className="font-telugu text-xl sm:text-2xl font-semibold text-[#8C6249] mb-4 sm:mb-5 tracking-normal">
              ప్రతి కప్పుది ఓ కథే...
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#5D463B] max-w-xl leading-relaxed mb-5 sm:mb-6 font-normal">
              Step into <strong className="font-semibold text-[#24130B]">Coffee Kathalu Café</strong> in Rangashaipet, Warangal. Enjoy freshly brewed Filter Coffee, slow-dum Chai, signature Amog &amp; floral Herbal Teas, crispy puffs, Chinese starters, and handi Dum Biryani.
            </p>

            {/* Services Filter Chips */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
              {['Coffee', 'Tea', 'Snacks', 'Milkshakes', 'Juices', 'Fast Food', 'Biryani'].map((srv) => (
                <span
                  key={srv}
                  className="px-2.5 sm:px-3.5 py-1 rounded-full bg-white/80 border border-[#E8D8C8] text-[11px] sm:text-xs font-bold text-[#4A2818] uppercase tracking-wider shadow-sm hover:border-[#C27A45] hover:text-[#C27A45] transition-colors cursor-pointer"
                >
                  {srv}
                </span>
              ))}
            </div>

            {/* Action Buttons with Modern Interactive Glow */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10">
              <a
                href="#menu"
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#4A2818] hover:bg-[#24130B] text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4 text-[#E5A967]" />
              </a>

              <a
                href={`https://wa.me/91${CAFE_INFO.phone}?text=Hi%20Coffee%20Kathalu!%20I%20would%20like%20to%20place%20an%20order.`}
                target="_blank"
                rel="noreferrer"
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Order</span>
              </a>

              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#FAF6F0] border-2 border-[#4A2818] hover:bg-[#4A2818]/5 text-[#24130B] text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#C27A45]" />
                <span>Call {CAFE_INFO.phone}</span>
              </a>

              <button
                onClick={() => setIsReservationOpen(true)}
                className="text-xs font-bold text-[#8C6249] hover:text-[#24130B] underline underline-offset-4 py-1 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C27A45]" />
                <span>Reserve a Table</span>
              </button>
            </div>

            {/* Proof Metric Tiles */}
            <div className="pt-5 sm:pt-6 border-t border-[#E8D8C8] w-full grid grid-cols-3 gap-2 sm:gap-4">
              <div className="glass-panel p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-center sm:text-left">
                <p className="font-sans text-lg sm:text-2xl font-extrabold tabular-nums text-[#24130B]">4.9 ★</p>
                <p className="text-[11px] text-[#7A6153] font-medium leading-tight mt-0.5">Warangal&apos;s Favorite</p>
              </div>
              <div className="glass-panel p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-center sm:text-left">
                <p className="font-sans text-lg sm:text-2xl font-extrabold tabular-nums text-[#24130B]">70+ Items</p>
                <p className="text-[11px] text-[#7A6153] font-medium leading-tight mt-0.5">Chai to Dum Biryani</p>
              </div>
              <div className="glass-panel p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-center sm:text-left">
                <p className="font-sans text-base sm:text-xl font-extrabold tabular-nums text-[#24130B]">7 AM – 10 PM</p>
                <p className="text-[11px] text-[#7A6153] font-medium leading-tight mt-0.5">Open All 7 Days</p>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Storefront + Kaapi Visual Showcase */}
          <div className="lg:col-span-5 relative flex flex-col justify-center items-center w-full">
            {/* Visual Selector Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 bg-white/90 backdrop-blur-md p-1 rounded-full border border-[#E8D8C8] shadow-sm z-30">
              <button
                onClick={() => setActiveVisual('ritual')}
                className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeVisual === 'ritual'
                    ? 'bg-[#4A2818] text-white shadow'
                    : 'text-[#6E5548] hover:text-[#24130B]'
                }`}
              >
                <Coffee className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5A967]" />
                <span>Coffee Ritual</span>
              </button>
              <button
                onClick={() => setActiveVisual('store')}
                className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeVisual === 'store'
                    ? 'bg-[#4A2818] text-white shadow'
                    : 'text-[#6E5548] hover:text-[#24130B]'
                }`}
              >
                <Store className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5A967]" />
                <span>Warangal Store</span>
              </button>
            </div>

            <div className="relative w-full max-w-[310px] sm:max-w-[430px] aspect-square flex items-center justify-center">
              {/* Outer Decorative Radial Halo */}
              <div className="absolute inset-0 rounded-full border border-[#D9BEA7]/50 bg-gradient-to-tr from-[#F5ECE1] to-[#EBDCCB]/60 shadow-inner" />

              {/* Main Visual Display */}
              <div className="relative z-20 w-[88%] h-[88%] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white group">
                <Image
                  src={activeVisual === 'ritual' ? '/hero-coffee-splash.jpg' : CAFE_INFO.storefrontImage}
                  alt={
                    activeVisual === 'ritual'
                      ? 'Coffee Kathalu Signature Coffee Ritual 3D Splash'
                      : 'Coffee Kathalu Modern Cafe Storefront'
                  }
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Ambient Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#E8D8C8] flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#4A2818] text-[#FAF6F0] flex items-center justify-center shrink-0 shadow">
                      <Coffee className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5A967]" />
                    </div>
                    <div className="truncate">
                      <p className="text-[11px] sm:text-xs font-bold text-[#24130B] truncate">
                        {activeVisual === 'ritual' ? 'Signature Filter Coffee' : 'Rangashaipet Sanctuary'}
                      </p>
                      <p className="text-[10px] sm:text-[11px] text-[#8C6249] font-medium truncate">
                        {activeVisual === 'ritual' ? `Fresh Brew • ₹${featuredOffer.price}` : 'Warangal - 506005'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(featuredOffer)}
                    className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 bg-[#C27A45] hover:bg-[#A76B43] text-white text-[11px] sm:text-xs font-bold rounded-full shadow transition-all active:scale-95 shrink-0 ml-1.5"
                  >
                    Order
                  </button>
                </div>
              </div>

              {/* Floating Top Badge */}
              <div className="absolute -top-2 right-1 sm:-top-3 sm:-right-2 z-30 bg-[#24130B] text-[#FAF6F0] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl border border-[#D89255]/40 flex items-center gap-1.5 sm:gap-2 animate-float-gentle text-[11px] sm:text-xs font-bold">
                <Flame className="w-3.5 h-3.5 text-[#E5A967]" />
                <span>{activeVisual === 'ritual' ? 'Chikmagalur Roast' : 'Rangashaipet Hub'}</span>
              </div>

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-3 left-1 sm:-bottom-4 sm:-left-2 z-30 bg-white text-[#24130B] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl border border-[#E8D8C8] flex items-center gap-1.5 sm:gap-2.5 animate-float-delayed text-[11px] sm:text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                <span>100% Fresh Daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
