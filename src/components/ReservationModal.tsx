'use client';

import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '@/context/CartContext';
import { CAFE_INFO } from '@/data/coffeeData';

export default function ReservationModal() {
  const { isReservationOpen, setIsReservationOpen, showToast } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00 AM');
  const [guests, setGuests] = useState('2 Guests');
  const [seating, setSeating] = useState('Window Barista Counter');
  const [isSuccess, setIsSuccess] = useState(false);

  const getWhatsAppReservationUrl = () => {
    const text = `*Table Reservation - Coffee Kathalu Cafe*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Date:* ${encodeURIComponent(date || 'Today')}%0A*Time:* ${encodeURIComponent(time)}%0A*Guests:* ${encodeURIComponent(guests)}%0A*Seating:* ${encodeURIComponent(seating)}%0A%0APlease confirm my table reservation!`;
    return `https://wa.me/91${CAFE_INFO.phone}?text=${text}`;
  };

  if (!isReservationOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#FACC15', '#EAB308', '#FFFFFF'],
      });
    } catch {
      // ignore
    }

    setIsSuccess(true);
    showToast(`Table confirmed for ${name}!`);
  };

  const handleClose = () => {
    setIsReservationOpen(false);
    setIsSuccess(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-lg bg-[#16181E] rounded-3xl shadow-2xl border border-[#2E323D] p-5 sm:p-8 max-h-[92vh] overflow-y-auto z-10 animate-fadeIn">
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#9CA3AF] hover:bg-[#22252D] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#F9FAFB] mb-2">
              Table Reserved!
            </h3>
            <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-sm mx-auto mb-6">
              We look forward to welcoming you, <span className="font-semibold text-[#FACC15]">{name}</span>. We will hold your table for 15 minutes past the reserved time.
            </p>
            <div className="bg-[#1E2028] p-4 rounded-2xl max-w-xs mx-auto border border-[#2E323D] text-xs text-[#D1D5DB] space-y-1 text-left mb-6">
              <p><span className="font-bold text-[#FACC15]">Party:</span> {guests}</p>
              <p><span className="font-bold text-[#FACC15]">Time:</span> {time}</p>
              <p><span className="font-bold text-[#FACC15]">Seating:</span> {seating}</p>
            </div>

            <div className="max-w-xs mx-auto space-y-2.5">
              <a
                href={getWhatsAppReservationUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={handleClose}
                className="w-full py-2.5 rounded-full bg-[#FACC15] text-[#09090B] text-xs font-extrabold uppercase tracking-wider hover:bg-[#EAB308] transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#22252D] border border-[#FACC15]/30 text-[#FACC15] text-[10px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3 text-[#FACC15]" />
                Sanctuary Seating
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#F9FAFB]">
                Reserve a Table
              </h3>
              <p className="text-xs text-[#9CA3AF] mt-1">
                Enjoy fresh brews, hot starters, and warm atmosphere with zero waiting.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#D1D5DB] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Ananya Rao"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1014] border border-[#2E323D] text-xs text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#D1D5DB] mb-1">
                    Phone / Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+91 90148 91413"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1014] border border-[#2E323D] text-xs text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#D1D5DB] mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0F1014] border border-[#2E323D] text-xs text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#D1D5DB] mb-1">
                    Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0F1014] border border-[#2E323D] text-xs text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                  >
                    <option>08:30 AM</option>
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>02:00 PM</option>
                    <option>04:30 PM</option>
                    <option>06:00 PM</option>
                    <option>08:00 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#D1D5DB] mb-1">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0F1014] border border-[#2E323D] text-xs text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                  >
                    <option>1 Person</option>
                    <option>2 Guests</option>
                    <option>3 - 4 Guests</option>
                    <option>5 - 8 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#D1D5DB] mb-1">
                  Seating Preference
                </label>
                <select
                  value={seating}
                  onChange={(e) => setSeating(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1014] border border-[#2E323D] text-xs text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                >
                  <option>Window Barista Counter</option>
                  <option>Cozy Lounge</option>
                  <option>Outdoor Patio</option>
                  <option>Quiet Corner</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-md active:scale-95 flex items-center justify-center gap-2 mt-4 cursor-pointer"
              >
                <span>Confirm Table Reservation</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
