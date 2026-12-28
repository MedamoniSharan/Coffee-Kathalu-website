'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, X, ZoomIn } from 'lucide-react';
import { GALLERY_IMAGES } from '@/data/coffeeData';

export default function StoreGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-[#09090B] relative border-t border-[#22252D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181A20] border border-[#FACC15]/30 text-[#FACC15] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-[#FACC15]" />
            Visual Diary
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-[#F9FAFB] tracking-[-0.02em] leading-tight mb-4">
            Store Gallery
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Take a glimpse into our Rangashaipet café storefront, signature teas, and culinary craftsmanship.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img.url)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-cafe hover:shadow-cafe-hover border border-[#2A2D36] hover:border-[#FACC15]/55 transition-all duration-300 bg-[#16181E] img-fx-shine"
            >
              <Image
                src={img.url}
                alt={img.title}
                fill
                className="object-cover img-fx-kenburns group-hover:scale-110 group-hover:brightness-105 transition-all duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15] mb-1">
                  {img.category}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#F9FAFB]">
                    {img.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-[#FACC15] text-[#09090B] flex items-center justify-center shrink-0">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Top Category Badge */}
              <div className="absolute top-4 left-4 bg-[#09090B]/85 backdrop-blur-sm border border-[#FACC15]/30 px-3 py-1 rounded-full text-[10px] font-bold text-[#FACC15] shadow-sm uppercase tracking-wider">
                {img.category}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[85vh] aspect-[4/3] sm:aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#FACC15]/30 bg-[#09090B]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Expanded preview"
              fill
              className="object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FACC15] text-[#09090B] hover:bg-[#EAB308] transition-colors shadow-lg cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
