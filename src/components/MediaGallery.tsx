"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export interface MediaGalleryItem {
  type: "image" | "video";
  src: string;
  title: string;
  subtitle?: string;
  brand?: string;
}

interface MediaGalleryProps {
  items: MediaGalleryItem[];
  className?: string;
}

/**
 * Interactive media gallery with a scrollable thumbnail sidebar and main viewer.
 */
export default function MediaGallery({ items, className = "" }: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 sm:gap-6 ${className}`}>
      {/* Thumbnail list */}
      <div className="order-2 lg:order-1 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible lg:h-[560px] lg:overflow-y-auto rounded-3xl border border-[#D7C3B1] bg-[#FAF6F0] p-3 shadow-sm">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative shrink-0 w-24 h-24 lg:w-full lg:h-auto lg:aspect-square rounded-xl overflow-hidden border-2 bg-[#140202] transition-all ${
                isActive ? "border-[#520000]" : "border-transparent hover:border-[#D7C3B1]"
              }`}
              aria-label={`View ${item.title}`}
            >
              {item.type === "video" ? (
                <>
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="w-4 h-4 text-white fill-white" />
                  </div>
                </>
              ) : (
                <Image src={item.src} alt={item.title} fill sizes="192px" className="object-cover" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main viewer */}
      <div className="order-1 lg:order-2 relative lg:h-[560px] rounded-3xl bg-[#140202] border border-[#D7C3B1] overflow-hidden">
        <div className="relative aspect-[4/5] sm:aspect-video lg:h-full lg:aspect-auto w-full h-full bg-[#140202] flex items-center justify-center overflow-hidden">
          {activeItem.type === "video" ? (
            <video
              key={activeItem.src}
              src={activeItem.src}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-contain"
            />
          ) : (
            <>
              <Image
                src={activeItem.src}
                alt=""
                fill
                aria-hidden="true"
                className="object-cover filter blur-md opacity-30 pointer-events-none"
              />
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain relative z-10 p-4"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
