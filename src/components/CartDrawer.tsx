'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '@/context/CartContext';
import { CAFE_INFO } from '@/data/coffeeData';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    discount,
    total,
    promoCode,
    applyPromo,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('CM-28491');

  const getWhatsAppOrderUrl = (orderRef?: string) => {
    const itemList = cart
      .map((ci) => {
        const unitPrice = ci.selectedOption?.price ?? ci.item.price;
        const label = ci.selectedOption?.label || ci.size || 'Regular';
        return `• ${ci.item.name} (${label}) x ${ci.quantity} = ₹${unitPrice * ci.quantity}`;
      })
      .join('%0A');

    const promoInfo = promoCode ? `%0A*Coupon Applied:* ${promoCode} (-₹${discount.toFixed(0)})` : '';
    const refInfo = orderRef ? `*Order Reference:* ${orderRef}%0A` : '';

    const text = `*New Order - Coffee Kathalu Cafe*%0A${refInfo}%0A*Items:*%0A${itemList}%0A%0A*Subtotal:* ₹${subtotal.toFixed(0)}${promoInfo}%0A*GST (5%):* ₹${(total * 0.05).toFixed(0)}%0A*Grand Total:* ₹${(total * 1.05).toFixed(0)}%0A%0A*Store:* 19-6-288/1, Rangashaipet, Warangal%0APlease prepare my order!`;

    return `https://wa.me/91${CAFE_INFO.phone}?text=${text}`;
  };

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon) return;
    applyPromo(inputCoupon);
    setInputCoupon('');
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    const newOrderNum = `CK-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderNumber(newOrderNum);

    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#FACC15', '#EAB308', '#FFFFFF', '#27272A'],
        });
      } catch {
        // ignore
      }
    }, 1200);
  };

  const handleFinish = () => {
    clearCart();
    setOrderComplete(false);
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-2 sm:pl-10">
        <div className="w-screen max-w-md bg-[#111216] shadow-2xl flex flex-col border-l border-[#2A2D36] animate-fadeIn">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-[#2A2D36] flex items-center justify-between bg-[#16181E]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#FACC15] text-[#09090B] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <h2 className="font-serif text-xl font-bold text-[#F9FAFB]">
                Your Coffee Tray
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full text-[#9CA3AF] hover:bg-[#22252D] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {orderComplete ? (
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center animate-fadeIn">
              <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#F9FAFB] mb-2">
                Order Received!
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-xs mb-6">
                Our team has started preparing your order fresh. Send it directly on WhatsApp or pick it up at our Rangashaipet counter.
              </p>
              <div className="bg-[#181A20] p-4 rounded-2xl w-full max-w-xs border border-[#2E323D] mb-6 text-xs text-[#D1D5DB] text-left space-y-1.5">
                <p><span className="font-bold text-[#FACC15]">Order #:</span> {orderNumber}</p>
                <p><span className="font-bold text-[#FACC15]">Est. Time:</span> 12 - 15 mins</p>
                <p><span className="font-bold text-[#FACC15]">Total:</span> ₹{(total * 1.05).toFixed(0)}</p>
              </div>

              <div className="w-full max-w-xs space-y-2.5">
                <a
                  href={getWhatsAppOrderUrl(orderNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Order to WhatsApp</span>
                </a>

                <button
                  onClick={handleFinish}
                  className="w-full py-3 rounded-full bg-[#FACC15] text-[#09090B] text-xs font-extrabold uppercase tracking-wider hover:bg-[#EAB308] transition-all cursor-pointer"
                >
                  Back to Café
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#181A20] border border-[#FACC15]/30 text-[#FACC15] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-serif text-lg font-bold text-[#F9FAFB] mb-1">
                Your tray is currently empty
              </p>
              <p className="text-xs text-[#9CA3AF] max-w-xs mb-6">
                Discover our signature Dum Tea, Amog Tea, Filter Coffee, Chicken Dum Biryani, and crispy snacks.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#FACC15] text-[#09090B] text-xs font-extrabold uppercase tracking-wider hover:bg-[#EAB308] transition-all cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                {cart.map((ci) => {
                  const itemPrice = ci.selectedOption?.price ?? ci.item.price;
                  const optionKey = `${ci.item.id}-${ci.selectedOption?.label || 'default'}`;

                  return (
                    <div
                      key={optionKey}
                      className="bg-[#181A20] rounded-2xl p-4 border border-[#2A2D36] flex gap-3 shadow-sm"
                    >
                      {/* Thumbnail */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#0D0E12] shrink-0">
                        <Image
                          src={ci.item.image}
                          alt={ci.item.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Info & Adjuster */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-serif text-sm font-bold text-[#F9FAFB]">
                              {ci.item.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(ci.item.id, ci.selectedOption?.label)}
                              className="text-[#9CA3AF] hover:text-rose-400 transition-colors p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#FACC15]">
                            {ci.selectedOption ? ci.selectedOption.label : ci.item.categoryLabel}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="font-bold text-xs text-[#F9FAFB] tabular-nums">
                            ₹{(itemPrice * ci.quantity).toFixed(0)}
                          </span>

                          <div className="flex items-center gap-2 bg-[#22252D] rounded-full px-2 py-0.5 border border-[#323642]">
                            <button
                              onClick={() => updateQuantity(ci.item.id, ci.quantity - 1, ci.selectedOption?.label)}
                              className="p-1 text-[#D1D5DB] hover:text-[#FACC15] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center text-[#FACC15] tabular-nums">
                              {ci.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(ci.item.id, ci.quantity + 1, ci.selectedOption?.label)}
                              className="p-1 text-[#D1D5DB] hover:text-[#FACC15] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Promo Code & Order Summary */}
              <div className="p-5 sm:p-6 bg-[#16181E] border-t border-[#2A2D36] space-y-4">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#FACC15]" />
                    <input
                      type="text"
                      placeholder="Try COFFEE10 or KATHALU30"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 bg-[#0F1014] rounded-xl text-xs text-[#F9FAFB] placeholder-[#6B7280] border border-[#2E323D] focus:outline-none focus:ring-1 focus:ring-[#FACC15]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold rounded-xl transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {promoCode && (
                  <p className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30">
                    Active Code: {promoCode}
                  </p>
                )}

                <div className="space-y-1.5 text-xs text-[#9CA3AF] border-b border-[#2A2D36] pb-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#F9FAFB] tabular-nums">₹{subtotal.toFixed(0)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Discount</span>
                      <span className="tabular-nums">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span className="tabular-nums">₹{(total * 0.05).toFixed(0)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-1">
                  <span className="font-sans text-base font-bold text-[#F9FAFB]">
                    Total
                  </span>
                  <span className="font-sans text-2xl font-extrabold tabular-nums text-[#FACC15]">
                    ₹{(total * 1.05).toFixed(0)}
                  </span>
                </div>

                <div className="space-y-2 pt-1">
                  <a
                    href={getWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Order via WhatsApp</span>
                  </a>

                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full py-3 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {isCheckingOut ? (
                      <span>Processing Order...</span>
                    ) : (
                      <>
                        <span>Pay &amp; Pickup at Café</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
