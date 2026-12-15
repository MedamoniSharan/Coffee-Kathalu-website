'use client';

import React from 'react';
import { ShoppingBag, ArrowRight, MessageSquare } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CAFE_INFO } from '@/data/coffeeData';

export default function FloatingCartBar() {
  const { cart, totalItems, total, setIsCartOpen } = useCart();

  if (totalItems === 0) return null;

  const generateWhatsAppUrl = () => {
    const itemList = cart
      .map((ci) => {
        const unitPrice = ci.selectedOption?.price ?? ci.item.price;
        const label = ci.selectedOption?.label || ci.size || 'Regular';
        return `• ${ci.item.name} (${label}) x ${ci.quantity} = ₹${unitPrice * ci.quantity}`;
      })
      .join('%0A');

    const msg = `*Order from Coffee Kathalu Website*%0A%0A${itemList}%0A%0A*Total: ₹${(total * 1.05).toFixed(0)}*%0A%0APlease confirm my order!`;
    return `https://wa.me/91${CAFE_INFO.phone}?text=${msg}`;
  };

  return (
    <aside aria-label="Tray quick action" className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-lg animate-fadeIn">
      <div className="bg-[#121318]/95 text-white backdrop-blur-xl rounded-full p-2.5 sm:p-3 shadow-2xl border border-[#FACC15]/45 flex items-center justify-between gap-2.5">
        {/* Tray count & total */}
        <div
          onClick={() => setIsCartOpen(true)}
          className="flex items-center gap-3 pl-2 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <div className="relative w-9 h-9 rounded-full bg-[#FACC15] flex items-center justify-center text-[#09090B] shrink-0 shadow-md">
            <ShoppingBag className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 bg-white text-[#09090B] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-[#F9FAFB]">Your Tray</span>
              <span className="text-[10px] text-[#FACC15] font-semibold">({totalItems} items)</span>
            </div>
            <p className="font-sans text-sm font-extrabold tabular-nums text-[#F9FAFB] leading-none mt-0.5">
              ₹{(total * 1.05).toFixed(0)} <span className="text-[9px] text-[#9CA3AF] font-normal">incl. tax</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={generateWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 transition-all active:scale-95 shadow-sm"
            title="Send Order Directly on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WhatsApp Order</span>
          </a>

          <button
            onClick={() => setIsCartOpen(true)}
            className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold flex items-center gap-1 sm:gap-1.5 transition-all active:scale-95 shadow-sm cursor-pointer"
          >
            <span className="sm:inline hidden">View</span>
            <span>Tray</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
