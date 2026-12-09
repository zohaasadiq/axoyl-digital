"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Slide = {
  type: "image" | "video";
  src: string;
  caption: string;
};

// Matches the "Trusted by Brands" marquee's px/sec speed (21 logos, 112px + 32px
// gap, 42s loop): (21 * 144) / 42.
const BRANDS_MARQUEE_SPEED_PX_PER_SEC = (21 * 144) / 42;

// Brand/folder key derived from the filename, e.g. "er-3.jpeg" -> "er".
function brandKey(src: string): string {
  const filename = src.split("/").pop() ?? "";
  const base = filename.replace(/\.[^.]+$/, "");
  return base.replace(/[-_]\d+$/, "").toLowerCase();
}

function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Shuffles slides so consecutive images never come from the same brand folder,
// including the seam where the duplicated loop wraps back to the start. Uses
// a greedy "most remaining items, excluding the last-used brand" placement,
// which guarantees no adjacent duplicates as long as no single brand holds
// more than half the slides (always true here with 9+ brands).
function shuffleNoAdjacentBrands(slides: Slide[]): Slide[] {
  if (slides.length < 2) return [...slides];

  const groups = new Map<string, Slide[]>();
  for (const slide of slides) {
    const key = brandKey(slide.src);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(slide);
  }

  let entries = shuffleArray(Array.from(groups.entries())).map(([key, items]) => ({
    key,
    items: shuffleArray(items),
  }));

  const result: Slide[] = [];
  let lastKey: string | null = null;
  while (result.length < slides.length) {
    entries = entries.filter((e) => e.items.length > 0);
    entries.sort((a, b) => b.items.length - a.items.length);
    const chosen = entries.find((e) => e.key !== lastKey) ?? entries[0];
    result.push(chosen.items.pop()!);
    lastKey = chosen.key;
  }

  const n = result.length;
  if (brandKey(result[0].src) === brandKey(result[n - 1].src)) {
    const lastBrand = brandKey(result[n - 1].src);
    for (let i = 1; i < n - 1; i++) {
      const a = brandKey(result[i].src);
      if (a === lastBrand) continue;
      const prevA = brandKey(result[i - 1].src);
      const nextA = brandKey(result[i + 1].src);
      const prevLast = brandKey(result[n - 2].src);
      if (lastBrand !== prevA && lastBrand !== nextA && a !== prevLast) {
        [result[i], result[n - 1]] = [result[n - 1], result[i]];
        break;
      }
    }
  }

  return result;
}

export default function DriveMediaSection() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [duration, setDuration] = useState(42);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/hero-slides")
      .then((res) => res.json())
      .then((data: Slide[]) => setSlides(shuffleNoAdjacentBrands(data)))
      .catch(() => setSlides([]));
  }, []);

  useEffect(() => {
    if (slides.length === 0 || !trackRef.current) return;
    const setFromWidth = () => {
      const trackWidth = trackRef.current?.scrollWidth ?? 0;
      const oneSetWidth = trackWidth / 2;
      if (oneSetWidth > 0) {
        setDuration(oneSetWidth / BRANDS_MARQUEE_SPEED_PX_PER_SEC);
      }
    };
    setFromWidth();
    window.addEventListener("resize", setFromWidth);
    return () => window.removeEventListener("resize", setFromWidth);
  }, [slides]);

  if (slides.length === 0) return null;

  const MARQUEE_ITEMS = [...slides, ...slides];

  return (
    <section className="py-10 sm:py-14 bg-[#FAF6F0] overflow-hidden">
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#FAF6F0] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#FAF6F0] to-transparent z-10 pointer-events-none" />

        <div
          ref={trackRef}
          style={{ animationDuration: `${duration}s` }}
          className="flex animate-marquee-left gap-4 sm:gap-6 items-center w-max">
          {MARQUEE_ITEMS.map((slide, idx) => (
            <div
              key={idx}
              className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-2xl overflow-hidden border border-[#D7C3B1] shrink-0"
            >
              {slide.type === "video" ? (
                <video
                  src={slide.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <Image
                  src={slide.src}
                  alt={slide.caption}
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
