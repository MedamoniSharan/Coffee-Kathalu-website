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

  // Format order message for WhatsApp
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
    const newOrderNum = `CM-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderNumber(newOrderNum);

    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#543323', '#C27A45', '#D89255', '#EEDBCA'],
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
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-2 sm:pl-10">
        <div className="w-screen max-w-md bg-[#FBF7F2] shadow-2xl flex flex-col border-l border-[#E8D6C4] animate-fadeIn">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-[#E8D6C4] flex items-center justify-between bg-[#F5EBE1]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#543323] text-white flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-[#EEDBCA]" />
              </div>
              <h2 className="font-serif text-xl font-bold text-[#2C1810]">
                Your Coffee Tray
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-[#543323] hover:bg-[#EEDBCA] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Content */}
          {orderComplete ? (
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#2C1810] mb-2">
                Order Received!
              </h3>
              <p className="text-xs text-[#6E5548] leading-relaxed max-w-xs mb-6">
                Our baristas have started grinding the beans for your order. We’ll notify you when your items are ready for pick up or delivery.
              </p>
              <div className="bg-[#F5EBE1] p-4 rounded-2xl w-full max-w-xs border border-[#E8D6C4] mb-6 text-xs text-[#543323] text-left space-y-1">
                <p><span className="font-bold">Order #:</span> {orderNumber}</p>
                <p><span className="font-bold">Est. Time:</span> 12 - 15 mins</p>
                <p><span className="font-bold">Total Paid:</span> ₹{(total * 1.05).toFixed(0)}</p>
              </div>

              <div className="w-full max-w-xs space-y-2.5">
                <a
                  href={getWhatsAppOrderUrl(orderNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Order to WhatsApp</span>
                </a>

                <button
                  onClick={handleFinish}
                  className="w-full py-3 rounded-full bg-[#543323] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#3D2314] transition-all"
                >
                  Back to Cafe
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#EEDBCA]/50 text-[#8C6249] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-serif text-lg font-bold text-[#2C1810] mb-1">
                Your tray is currently empty
              </p>
              <p className="text-xs text-[#7A6153] max-w-xs mb-6">
                Discover our signature Dum Tea, Amog Tea, Filter Coffee, Chicken Dum Biryani, and crispy snacks.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#543323] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#3D2314] transition-all"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.map((ci) => {
                  const itemPrice = ci.selectedOption?.price ?? ci.item.price;
                  const optionKey = `${ci.item.id}-${ci.selectedOption?.label || 'default'}`;

                  return (
                    <div
                      key={optionKey}
                      className="bg-white rounded-2xl p-4 border border-[#E8D6C4] flex gap-3 shadow-sm"
                    >
                      {/* Thumbnail */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#EEDBCA]/40 shrink-0">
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
                            <h4 className="font-serif text-sm font-bold text-[#2C1810]">
                              {ci.item.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(ci.item.id, ci.selectedOption?.label)}
                              className="text-[#9E8373] hover:text-rose-600 transition-colors p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#8C6249]">
                            {ci.selectedOption ? ci.selectedOption.label : ci.item.categoryLabel}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="font-bold text-xs text-[#2C1810]">
                            ₹{(itemPrice * ci.quantity).toFixed(0)}
                          </span>

                          <div className="flex items-center gap-2 bg-[#F5EBE1] rounded-full px-2 py-0.5 border border-[#E8D6C4]">
                            <button
                              onClick={() => updateQuantity(ci.item.id, ci.quantity - 1, ci.selectedOption?.label)}
                              className="p-1 text-[#543323] hover:text-[#2C1810]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center text-[#2C1810]">
                              {ci.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(ci.item.id, ci.quantity + 1, ci.selectedOption?.label)}
                              className="p-1 text-[#543323] hover:text-[#2C1810]"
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
              <div className="p-6 bg-[#F5EBE1] border-t border-[#E8D6C4] space-y-4">
                {/* Coupon Input */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C6249]" />
                    <input
                      type="text"
                      placeholder="Try COFFEE10 or KATHALU30"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 bg-white rounded-xl text-xs text-[#2C1810] border border-[#E8D6C4] focus:outline-none focus:ring-1 focus:ring-[#C27A45]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#543323] text-white text-xs font-semibold rounded-xl hover:bg-[#3D2314] transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {promoCode && (
                  <p className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                    Active Code: {promoCode}
                  </p>
                )}

                {/* Subtotals */}
                <div className="space-y-1.5 text-xs text-[#6E5548] border-b border-[#E8D6C4] pb-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#2C1810]">₹{subtotal.toFixed(0)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Discount</span>
                      <span>-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span>₹{(total * 0.05).toFixed(0)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-1">
                  <span className="font-sans text-base font-bold text-[#2C1810]">
                    Total
                  </span>
                  <span className="font-sans text-2xl font-extrabold tabular-nums text-[#2C1810]">
                    ₹{(total * 1.05).toFixed(0)}
                  </span>
                </div>

                {/* WhatsApp & Standard Checkout Action Buttons */}
                <div className="space-y-2 pt-1">
                  <a
                    href={getWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Order via WhatsApp</span>
                  </a>

                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full py-3 rounded-full bg-[#543323] hover:bg-[#3D2314] text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-sm active:scale-95 disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <span>Processing Order...</span>
                    ) : (
                      <>
                        <span>Pay & Pickup at Cafe</span>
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
