'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, X, Sparkles, Phone, Building2, MessageSquare } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CAFE_INFO } from '@/data/coffeeData';

interface NavbarProps {
  onOpenFranchise: () => void;
}

export default function Navbar({ onOpenFranchise }: NavbarProps) {
  const { totalItems, setIsCartOpen, setIsReservationOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Daily Offers', href: '#offers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner Ribbon — Obsidian Black + Golden Yellow */}
      <div className="bg-[#050507] text-[#E5E7EB] py-1.5 sm:py-2 px-3 sm:px-4 text-[10px] sm:text-[11px] font-semibold border-b border-[#262932] relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5 sm:gap-2 truncate">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FACC15] animate-ping inline-block shrink-0" />
            <span className="text-[#FACC15] tracking-wider uppercase font-bold truncate">
              {CAFE_INFO.tagline}
            </span>
            <span className="hidden md:inline text-white/25">•</span>
            <span className="hidden md:inline font-telugu text-[#D1D5DB]">
              {CAFE_INFO.teluguTagline}
            </span>
          </div>

          <div className="flex items-center shrink-0">
            <button
              onClick={onOpenFranchise}
              className="text-[#F9FAFB] hover:text-[#FACC15] transition-colors flex items-center gap-1 cursor-pointer text-[10px] sm:text-xs bg-[#181A20] px-2.5 py-0.5 rounded-full border border-[#FACC15]/30 hover:border-[#FACC15]"
            >
              <Building2 className="w-3 h-3 text-[#FACC15]" />
              <span className="text-[#FACC15] font-semibold hidden xs:inline">Franchise:</span>
              <span className="font-semibold tabular-nums">{CAFE_INFO.franchisePhone}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Charcoal Glass Header */}
      <header
        className={`fixed top-[28px] sm:top-[33px] left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#09090B]/95 backdrop-blur-xl shadow-2xl border-b border-[#262932] py-2 sm:py-2.5'
            : 'bg-[#111215]/90 backdrop-blur-md py-2.5 sm:py-3.5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo: Official Brand Logo Emblem */}
            <Link href="#home" className="flex items-center gap-2.5 group">
              <div className="relative h-11 w-32 sm:h-13 sm:w-40 rounded-xl bg-black px-2 py-1 border border-[#FACC15]/35 shadow-sm group-hover:border-[#FACC15] group-hover:scale-105 transition-all duration-200">
                <Image
                  src={CAFE_INFO.logoEnglish}
                  alt="Coffee Kathalu Official Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="hidden sm:flex flex-col">
                <span className="font-serif text-lg font-bold tracking-tight text-[#F9FAFB] leading-none group-hover:text-[#FACC15] transition-colors">
                  {CAFE_INFO.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] font-semibold mt-0.5">
                  Warangal • Rangashaipet
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[13px] font-semibold tracking-wide text-[#D1D5DB] hover:text-[#FACC15] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#FACC15] hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Action Icons */}
            <div className="hidden md:flex items-center gap-3">
              {/* Quick Call */}
              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="text-xs font-bold text-[#F9FAFB] bg-[#1E2028] hover:bg-[#272A35] px-3.5 py-2 rounded-full border border-[#343846] hover:border-[#FACC15]/50 transition-all flex items-center gap-1.5 shadow-sm active:scale-95 tabular-nums"
                title="Call Coffee Kathalu"
              >
                <Phone className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{CAFE_INFO.phone}</span>
              </a>

              {/* Table Reservation Button */}
              <button
                onClick={() => setIsReservationOpen(true)}
                className="text-xs font-bold tracking-wider uppercase text-[#09090B] bg-[#FACC15] hover:bg-[#EAB308] px-4 py-2 rounded-full transition-all flex items-center gap-1.5 active:scale-95 shadow-md cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#09090B]" />
                Book Table
              </button>

              {/* Shopping Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Open Tray"
                className="relative p-2.5 rounded-full text-[#F9FAFB] bg-[#1E2028] hover:bg-[#2A2D38] border border-[#343846] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#FACC15] text-[#09090B] text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-md">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="p-2 text-[#FACC15] bg-[#1E2028] border border-[#343846] rounded-full"
                aria-label="Call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-[#F9FAFB] bg-[#1E2028] border border-[#343846] rounded-full"
                aria-label="Tray"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#FACC15] text-[#09090B] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#F9FAFB] rounded-lg bg-[#1E2028] border border-[#343846] hover:border-[#FACC15]/50 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#121316]/98 backdrop-blur-xl border-b border-[#2E323D] px-5 sm:px-6 py-4 sm:py-5 shadow-2xl transition-all animate-fadeIn max-h-[calc(100vh-70px)] overflow-y-auto">
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold uppercase tracking-wider text-[#F9FAFB] hover:text-[#FACC15] py-2 border-b border-[#262932]"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenFranchise();
                  }}
                  className="w-full py-2.5 rounded-full bg-[#1E2028] border border-[#FACC15]/40 text-[#FACC15] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Building2 className="w-4 h-4 text-[#FACC15]" />
                  Franchise Inquiry (9014891413)
                </button>
                <a
                  href={`tel:${CAFE_INFO.phone}`}
                  className="w-full py-2.5 rounded-full bg-[#242731] text-[#F9FAFB] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-[#343846]"
                >
                  <Phone className="w-4 h-4 text-[#FACC15]" />
                  Call {CAFE_INFO.displayPhone}
                </a>
                <a
                  href={`https://wa.me/91${CAFE_INFO.phone}?text=Hi%20Coffee%20Kathalu!%20I%20would%20like%20to%20order.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Order on WhatsApp
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsReservationOpen(true);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#FACC15] text-[#09090B] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Book Table Reservation
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
