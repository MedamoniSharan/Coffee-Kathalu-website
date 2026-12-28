'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Coffee, Clock, Phone, Sparkles, Flame, CheckCircle2, MessageSquare, Store, Play } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { MENU_ITEMS, SPECIAL_OFFERS, CAFE_INFO } from '@/data/coffeeData';

interface HeroSectionProps {
  onReplayIntro?: () => void;
}

export default function HeroSection({ onReplayIntro }: HeroSectionProps) {
  const { addToCart, setIsReservationOpen } = useCart();
  const [activeVisual, setActiveVisual] = useState<'ritual' | 'store' | 'intro'>('ritual');
  const featuredOffer = MENU_ITEMS.find((m) => m.id === 'cof-1') || SPECIAL_OFFERS[1]; // Signature Coffee

  return (
    <section
      id="home"
      className="relative pt-[76px] sm:pt-[86px] pb-16 sm:pb-24 md:pb-28 overflow-hidden bg-gradient-to-b from-[#09090B] via-[#121318] to-[#0E0F13]"
    >
      {/* Premium Golden Yellow & Charcoal Ambient Glows */}
      <div className="absolute top-12 left-1/4 w-[420px] h-[420px] bg-[#FACC15]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#52525B]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Luxury Diagonal Espresso & Gold Lattice Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none select-none bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23FACC15' stroke-width='0.75'%3E%3Cpath d='M0 40 Q20 20 40 40 T80 40'/%3E%3Cpath d='M0 0 Q20 20 40 0 T80 0'/%3E%3Cpath d='M0 80 Q20 60 40 80 T80 80'/%3E%3Ccircle cx='40' cy='40' r='2' fill='%23FACC15'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Full-Bleed Edge-to-Edge Square Banner — Zero Left/Right Space */}
      <div className="relative z-10 w-full mb-8 sm:mb-12 rounded-none overflow-hidden py-7 px-0 sm:py-11 sm:px-6 border-y-2 border-x-0 border-[#FACC15]/80 shadow-[0_24px_70px_-14px_rgba(250,204,21,0.32)] group img-fx-shine">
        {/* New Seamless Golden Yellow & Creamy White Coffee Pattern Image */}
        <Image
          src="/coffee-banner-pattern.jpg"
          alt="Coffee Kathalu Golden Yellow and Creamy White Coffee Pattern Backdrop"
          fill
          className="object-cover object-center img-fx-kenburns group-hover:scale-108 transition-transform duration-700"
          priority
        />

        {/* Subtle luminous depth vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/15 pointer-events-none" />

        {/* Square-Edged Full-Width Brand Crest Plaque */}
        <div className="relative z-10 w-full sm:max-w-4xl mx-auto rounded-none bg-[#09090B]/95 backdrop-blur-md py-3.5 px-3 sm:p-5 border-y sm:border border-[#FACC15]/70 shadow-2xl">
          {/* Mobile: Stacked English & Telugu brand marks spanning full width */}
          <div className="sm:hidden flex flex-col items-center gap-2 py-0.5">
            <div className="relative w-full max-w-[330px] aspect-[350/138]">
              <Image
                src={CAFE_INFO.logoEnglish}
                alt="Coffee Kathalu Cafe Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="w-full h-[1px] bg-white/15" />
            <div className="relative w-full max-w-[240px] aspect-[290/138]">
              <Image
                src={CAFE_INFO.logoTelugu}
                alt="కాఫీ కథలు కేఫ్ లోగో"
                fill
                className="object-contain"
                priority
              />
            </div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#FACC15] uppercase text-center pt-1">
              COFFEE | TEA | HOT MILK | SNACKS | MILKSHAKES | FAST FOOD | BIRYANI
            </p>
          </div>

          {/* Tablet & Desktop: Full-Width Large Master Banner */}
          <div className="hidden sm:block relative w-full aspect-[1024/163]">
            <Image
              src={CAFE_INFO.logoBanner}
              alt="Coffee Kathalu Official Logo Banner"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Full-Width Single-Line Big Hero Headline — Uniform Font & One Line */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="font-serif font-bold text-[#F9FAFB] tracking-[-0.02em] leading-none whitespace-nowrap text-[clamp(1.65rem,5.2vw,4.5rem)] drop-shadow-sm">
            Every Cup Has A Story
          </h1>
          <div className="mt-3 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <span className="h-[2px] w-14 bg-[#FACC15] rounded-full hidden sm:block" />
            <p className="font-telugu text-lg sm:text-2xl font-semibold text-[#FACC15] tracking-normal">
              ప్రతి కప్పుది ఓ కథే...
            </p>
            <span className="h-[2px] w-14 bg-[#FACC15] rounded-full hidden sm:block" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Premium Status, Description, Chips & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Live Status Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#181A20] border border-[#2E323D] text-[#E5E7EB] text-[11px] sm:text-xs font-semibold shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Brewing Live at Rangashaipet</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#09090B] text-[11px] sm:text-xs font-bold shadow-sm">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Open 7:00 AM – 10:00 PM Daily</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-lg text-[#D1D5DB] max-w-xl leading-relaxed mb-6 font-normal">
              Welcome to <strong className="font-semibold text-[#FACC15]">Coffee Kathalu Café</strong> in Rangashaipet, Warangal. Experience freshly brewed Filter Coffee, slow-dum Chai, signature Amog &amp; floral Herbal Teas, crispy puffs, Chinese starters, and handi Dum Biryani.
            </p>

            {/* Services Filter Chips */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-7">
              {['Hot Tea', 'Hot Milk', 'Coffee', 'Herbal Teas', 'Snacks', 'Puffs & Rolls', 'Fast Food', 'Biryani', 'Shakes'].map((srv) => (
                <a
                  key={srv}
                  href="#menu"
                  className="px-3 sm:px-3.5 py-1 rounded-full bg-[#1B1D24] border border-[#2F333F] text-[11px] sm:text-xs font-semibold text-[#E5E7EB] uppercase tracking-wider hover:border-[#FACC15] hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  {srv}
                </a>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto mb-8">
              <a
                href="#menu"
                className="px-6 sm:px-8 py-3.5 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold uppercase tracking-wider shadow-[0_8px_24px_-6px_rgba(250,204,21,0.45)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/91${CAFE_INFO.phone}?text=Hi%20Coffee%20Kathalu!%20I%20would%20like%20to%20place%20an%20order.`}
                target="_blank"
                rel="noreferrer"
                className="px-5 sm:px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Order</span>
              </a>

              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="px-5 sm:px-6 py-3.5 rounded-full bg-[#181A20] border border-[#343846] hover:border-[#FACC15] text-[#F9FAFB] hover:text-[#FACC15] text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FACC15]" />
                <span>Call {CAFE_INFO.phone}</span>
              </a>

              <button
                onClick={() => setIsReservationOpen(true)}
                className="text-xs font-semibold text-[#D1D5DB] hover:text-[#FACC15] underline underline-offset-4 py-1 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>Reserve a Table</span>
              </button>

              {onReplayIntro && (
                <button
                  onClick={onReplayIntro}
                  className="text-xs font-semibold text-[#FACC15] hover:text-[#FDE047] underline underline-offset-4 py-1 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Intro</span>
                </button>
              )}
            </div>

            {/* Proof Metric Tiles — Black, Grey & Yellow */}
            <div className="pt-5 sm:pt-6 border-t border-[#262932] w-full grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="bg-[#16181E] border border-[#282B34] p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center sm:text-left">
                <p className="font-sans text-lg sm:text-2xl font-extrabold tabular-nums text-[#FACC15]">4.9 ★</p>
                <p className="text-[11px] text-[#9CA3AF] font-medium leading-tight mt-0.5">Warangal&apos;s Favorite</p>
              </div>
              <div className="bg-[#16181E] border border-[#282B34] p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center sm:text-left">
                <p className="font-sans text-lg sm:text-2xl font-extrabold tabular-nums text-[#F9FAFB]">70+ Items</p>
                <p className="text-[11px] text-[#9CA3AF] font-medium leading-tight mt-0.5">Chai to Dum Biryani</p>
              </div>
              <div className="bg-[#16181E] border border-[#282B34] p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center sm:text-left">
                <p className="font-sans text-sm sm:text-xl font-extrabold tabular-nums text-[#F9FAFB]">7 AM – 10 PM</p>
                <p className="text-[11px] text-[#9CA3AF] font-medium leading-tight mt-0.5">Open All 7 Days</p>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Original Store + Coffee Visual Showcase */}
          <div className="lg:col-span-5 relative flex flex-col justify-center items-center w-full">
            {/* Visual Selector Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 mb-3 sm:mb-4 bg-[#181A20] p-1 rounded-full border border-[#2E323D] shadow-lg z-30">
              <button
                onClick={() => setActiveVisual('ritual')}
                className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeVisual === 'ritual'
                    ? 'bg-[#FACC15] text-[#09090B] shadow'
                    : 'text-[#D1D5DB] hover:text-white'
                }`}
              >
                <Coffee className={`w-3.5 h-3.5 ${activeVisual === 'ritual' ? 'text-[#09090B]' : 'text-[#FACC15]'}`} />
                <span>Coffee Ritual</span>
              </button>
              <button
                onClick={() => setActiveVisual('store')}
                className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeVisual === 'store'
                    ? 'bg-[#FACC15] text-[#09090B] shadow'
                    : 'text-[#D1D5DB] hover:text-white'
                }`}
              >
                <Store className={`w-3.5 h-3.5 ${activeVisual === 'store' ? 'text-[#09090B]' : 'text-[#FACC15]'}`} />
                <span>Original Store</span>
              </button>
              <button
                onClick={() => setActiveVisual('intro')}
                className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeVisual === 'intro'
                    ? 'bg-[#FACC15] text-[#09090B] shadow'
                    : 'text-[#D1D5DB] hover:text-white'
                }`}
              >
                <Play className={`w-3.5 h-3.5 fill-current ${activeVisual === 'intro' ? 'text-[#09090B]' : 'text-[#FACC15]'}`} />
                <span>Intro Video</span>
              </button>
            </div>

            <div className="relative w-full max-w-[310px] sm:max-w-[430px] aspect-square flex items-center justify-center">
              {/* Outer Decorative Radial Halo */}
              <div className="absolute inset-0 rounded-full border border-[#FACC15]/25 bg-gradient-to-tr from-[#16181E] to-[#232630] shadow-inner" />

              {/* Main Visual Display */}
              <div className="relative z-20 w-[88%] h-[88%] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-[#2A2D36] group bg-black img-fx-shine">
                {activeVisual === 'intro' ? (
                  <video
                    src="/intro-video.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <Image
                    src={activeVisual === 'ritual' ? '/hero-coffee-splash.jpg' : CAFE_INFO.storefrontImage}
                    alt={
                      activeVisual === 'ritual'
                        ? 'Coffee Kathalu Signature Coffee Ritual 3D Splash'
                        : 'Coffee Kathalu Original Cafe Storefront at Rangashaipet'
                    }
                    fill
                    priority
                    className="object-cover img-fx-kenburns group-hover:scale-110 group-hover:brightness-105 transition-all duration-700"
                  />
                )}

                {/* Ambient Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 bg-[#111216]/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#FACC15]/30 flex items-center justify-between shadow-xl">
                  <div className="flex items-center gap-2 sm:gap-2.5 truncate">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FACC15] text-[#09090B] flex items-center justify-center shrink-0 shadow">
                      {activeVisual === 'intro' ? <Play className="w-4 h-4 fill-current" /> : <Coffee className="w-4 h-4" />}
                    </div>
                    <div className="truncate">
                      <p className="text-[11px] sm:text-xs font-bold text-[#F9FAFB] truncate">
                        {activeVisual === 'intro'
                          ? 'Coffee Kathalu Café Intro'
                          : activeVisual === 'ritual'
                          ? 'Signature Filter Coffee'
                          : 'Rangashaipet Original Store'}
                      </p>
                      <p className="text-[10px] sm:text-[11px] text-[#FACC15] font-semibold truncate tabular-nums">
                        {activeVisual === 'intro'
                          ? 'Every Cup Has A Story'
                          : activeVisual === 'ritual'
                          ? `Fresh Brew • ₹${featuredOffer.price}`
                          : '19-6-288/1, Warangal'}
                      </p>
                    </div>
                  </div>
                  {activeVisual === 'intro' && onReplayIntro ? (
                    <button
                      onClick={onReplayIntro}
                      className="px-3 sm:px-3.5 py-1.5 bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-[11px] sm:text-xs font-extrabold rounded-full shadow transition-all active:scale-95 shrink-0 ml-1.5 cursor-pointer"
                    >
                      Fullscreen
                    </button>
                  ) : (
                    <button
                      onClick={() => addToCart(featuredOffer)}
                      className="px-3 sm:px-3.5 py-1.5 bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-[11px] sm:text-xs font-extrabold rounded-full shadow transition-all active:scale-95 shrink-0 ml-1.5 cursor-pointer"
                    >
                      Order
                    </button>
                  )}
                </div>
              </div>

              {/* Floating Top Badge */}
              <div className="absolute -top-2 right-1 sm:-top-3 sm:-right-2 z-30 bg-[#09090B] text-[#FACC15] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl border border-[#FACC15]/40 flex items-center gap-1.5 sm:gap-2 animate-float-gentle text-[11px] sm:text-xs font-bold">
                <Flame className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{activeVisual === 'ritual' ? 'Signature Roast' : 'Rangashaipet Hub'}</span>
              </div>

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-3 left-1 sm:-bottom-4 sm:-left-2 z-30 bg-[#181A20] text-[#F9FAFB] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl border border-[#2E323D] flex items-center gap-1.5 sm:gap-2.5 animate-float-delayed text-[11px] sm:text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                <span>100% Fresh Daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
