'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CAFE_INFO } from '@/data/coffeeData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C120C] text-[#F5EBE1] pt-12 sm:pt-16 pb-28 sm:pb-12 border-t border-[#362117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Full Official Banner Logo in Footer */}
        <div className="mb-12 p-3 sm:p-4 rounded-3xl bg-black border border-[#3E2317] max-w-3xl mx-auto">
          <div className="relative w-full aspect-[1024/163]">
            <Image
              src={CAFE_INFO.logoBanner}
              alt="Coffee Kathalu Official Logo Banner"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3E2317]">
          {/* Col 1: Brand & Socials */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="#home" className="flex items-center gap-3 mb-4 group">
              <div className="relative h-11 w-32 rounded-lg bg-black p-1 border border-[#543323] overflow-hidden">
                <Image
                  src={CAFE_INFO.logoEnglish}
                  alt="Coffee Kathalu"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>

            <p className="text-xs text-[#D9BEA7] leading-relaxed max-w-sm mb-3">
              <strong className="text-white uppercase tracking-wide">{CAFE_INFO.tagline}</strong><br />
              <span className="font-telugu text-[#E5A967] text-sm">{CAFE_INFO.teluguTagline}</span>
            </p>

            <p className="text-xs text-[#9E8373] leading-relaxed max-w-sm mb-4">
              Every cup has a story. Authentic Dum Chai, Filter Coffee, Amog &amp; Herbal Flower Teas, crispy snacks, starters, milkshakes, and handi Dum Biryani.
            </p>

            {/* Franchise inquiry pill */}
            <div className="mb-5 bg-[#2C1810] px-3.5 py-1.5 rounded-xl border border-[#543323] text-xs">
              <span className="text-[#D89255] font-bold">For Franchise: </span>
              <a href={`tel:${CAFE_INFO.franchisePhone}`} className="text-white font-semibold tabular-nums hover:underline">
                {CAFE_INFO.franchisePhone}
              </a>
            </div>

            {/* Instagram Tag Badge */}
            <a
              href={CAFE_INFO.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2C1810] text-[#EEDBCA] text-xs font-semibold mb-5 hover:bg-[#C27A45] hover:text-white transition-colors"
            >
              <span>Instagram:</span>
              <span className="text-[#D89255] hover:underline">{CAFE_INFO.social.instagramTag}</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a
                href={CAFE_INFO.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-[#8C6249] flex items-center justify-center text-[#EEDBCA] hover:bg-[#C27A45] hover:text-white hover:border-[#C27A45] transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={CAFE_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-[#8C6249] flex items-center justify-center text-[#EEDBCA] hover:bg-[#C27A45] hover:text-white hover:border-[#C27A45] transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={CAFE_INFO.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#8C6249] flex items-center justify-center text-[#EEDBCA] hover:bg-[#C27A45] hover:text-white hover:border-[#C27A45] transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/91${CAFE_INFO.phone}?text=Hi%20Coffee%20Kathalu,%20I%20would%20like%20to%20order.`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full border border-emerald-600 bg-emerald-600/10 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.769.818 2.791.819h.002c3.182 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.768-5.769-5.768zm0 10.354c-.933 0-1.745-.262-2.48-.722l-.178-.109-1.579.414.421-1.54-.118-.188c-.504-.798-.82-1.564-.819-2.443.001-2.488 2.025-4.444 4.512-4.444 2.487 0 4.443 1.956 4.443 4.443-.001 2.489-1.957 4.443-4.444 4.443zm2.593-3.326c-.142-.071-.84-.415-.97-.462-.13-.047-.225-.071-.319.071-.095.142-.366.462-.449.557-.083.095-.166.107-.308.036s-.603-.222-1.149-.708c-.424-.379-.711-.847-.794-.989-.083-.142-.009-.219.062-.29.064-.064.142-.166.213-.249.071-.083.095-.142.142-.237.047-.095.024-.178-.012-.249s-.319-.769-.438-1.053c-.115-.277-.233-.239-.319-.244l-.272-.005c-.095 0-.249.036-.379.178s-.509.497-.509 1.212.521 1.408.592 1.503c.071.095 1.026 1.567 2.485 2.196.347.15.619.24.831.307.349.111.666.095.917.058.28-.042.84-.343.959-.675.118-.331.118-.615.083-.675-.036-.059-.13-.095-.272-.166z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Services / Offerings */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              What We Serve
            </h4>
            <ul className="space-y-2 text-xs text-[#D9BEA7]">
              {['Coffee', 'Tea', 'Snacks', 'Milkshakes', 'Juices', 'Fast Food', 'Biryani'].map((s) => (
                <li key={s}>
                  <a href="#menu" className="hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#D9BEA7]">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-white transition-colors">
                  Daily Offers
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Coffee Kathalu
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Store Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info (Exact Real Business Details) */}
          <div className="lg:col-span-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h4>
            <div className="text-xs text-[#D9BEA7] space-y-2.5 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D89255] shrink-0 mt-0.5" />
                <p>
                  <strong>19-6-288/1</strong>, Rangashaipet,<br />
                  Warangal - 506005, Telangana
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D89255] shrink-0" />
                <a
                  href={`tel:${CAFE_INFO.phone}`}
                  className="text-[#F5EBE1] font-bold hover:text-[#D89255] transition-colors"
                >
                  +91 {CAFE_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-4 h-4 text-emerald-400 shrink-0 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.769.818 2.791.819h.002c3.182 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.768-5.769-5.768zm0 10.354c-.933 0-1.745-.262-2.48-.722l-.178-.109-1.579.414.421-1.54-.118-.188c-.504-.798-.82-1.564-.819-2.443.001-2.488 2.025-4.444 4.512-4.444 2.487 0 4.443 1.956 4.443 4.443-.001 2.489-1.957 4.443-4.444 4.443zm2.593-3.326c-.142-.071-.84-.415-.97-.462-.13-.047-.225-.071-.319.071-.095.142-.366.462-.449.557-.083.095-.166.107-.308.036s-.603-.222-1.149-.708c-.424-.379-.711-.847-.794-.989-.083-.142-.009-.219.062-.29.064-.064.142-.166.213-.249.071-.083.095-.142.142-.237.047-.095.024-.178-.012-.249s-.319-.769-.438-1.053c-.115-.277-.233-.239-.319-.244l-.272-.005c-.095 0-.249.036-.379.178s-.509.497-.509 1.212.521 1.408.592 1.503c.071.095 1.026 1.567 2.485 2.196.347.15.619.24.831.307.349.111.666.095.917.058.28-.042.84-.343.959-.675.118-.331.118-.615.083-.675-.036-.059-.13-.095-.272-.166z" />
                  </svg>
                </span>
                <a
                  href={`https://wa.me/91${CAFE_INFO.phone}?text=Hi%20Coffee%20Kathalu,%20I%20would%20like%20to%20order.`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 font-bold hover:underline"
                >
                  WhatsApp (+91 {CAFE_INFO.phone})
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D89255] shrink-0" />
                <a
                  href={`mailto:${CAFE_INFO.email}`}
                  className="text-[#C27A45] hover:underline"
                >
                  {CAFE_INFO.email}
                </a>
              </div>

              <div className="pt-2">
                <div className="flex items-start gap-2 bg-[#2C1810] p-2.5 rounded-xl border border-[#3E2317]">
                  <Clock className="w-4 h-4 text-[#D89255] shrink-0 mt-0.5" />
                  <div className="text-[11px] text-[#EEDBCA]">
                    <span className="font-bold text-white block">Business Hours (Open Daily)</span>
                    Mon – Sun: <strong>7:00 AM – 10:00 PM</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8C6249]">
          <p className="text-center md:text-left">
            &copy; 2026. All Rights Reserved by <strong>Coffee Kathalu Cafe</strong>, Warangal.
          </p>

          {/* Made by Staffarc Credit Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#241710] border border-[#3E2317] text-[#D9BEA7] shadow-sm">
            <span className="text-[11px] text-[#9E8373]">Made by</span>
            <Image
              src="/staffarc-logo.avif"
              alt="Staffarc Logo"
              width={20}
              height={20}
              className="w-5 h-5 object-contain shrink-0"
            />
            <span className="font-bold tracking-wide text-white">Staffarc</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Every Cup Has A Story...</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-[#2C1810] hover:bg-[#C27A45] text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
