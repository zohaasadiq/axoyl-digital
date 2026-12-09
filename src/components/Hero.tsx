"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

type Slide = {
  type: "image" | "video";
  src: string;
  caption: string;
};

// Brand/folder key derived from the filename, e.g. "er-3.jpeg" -> "er".
function brandKeyOf(src: string): string {
  const filename = src.split("/").pop() ?? "";
  const base = filename.replace(/\.[^.]+$/, "");
  return base.replace(/[-_]\d+$/, "").toLowerCase();
}

// Picks the next slide (cyclically from startIndex) whose brand isn't in
// usedBrands and whose index isn't in usedIndices, falling back to any unused
// slide if every remaining one shares a used brand.
function pickDifferentBrandSlide(
  slides: Slide[],
  startIndex: number,
  usedIndices: Set<number>,
  usedBrands: Set<string>
): { index: number; slide: Slide } {
  for (let offset = 1; offset <= slides.length; offset++) {
    const idx = (startIndex + offset) % slides.length;
    if (usedIndices.has(idx)) continue;
    if (!usedBrands.has(brandKeyOf(slides[idx].src))) {
      return { index: idx, slide: slides[idx] };
    }
  }
  for (let offset = 1; offset <= slides.length; offset++) {
    const idx = (startIndex + offset) % slides.length;
    if (!usedIndices.has(idx)) return { index: idx, slide: slides[idx] };
  }
  return { index: startIndex, slide: slides[startIndex] };
}

function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Shuffles slides so that stepping through them in order never lands on the
// same brand folder twice in a row, including the wrap from last back to
// first. Uses a greedy "most remaining items, excluding the last-used brand"
// placement, which guarantees no adjacent duplicates as long as no single
// brand holds more than half the slides (always true here with 9+ brands).
function shuffleNoAdjacentBrands(slides: Slide[]): Slide[] {
  if (slides.length < 2) return [...slides];

  const groups = new Map<string, Slide[]>();
  for (const slide of slides) {
    const key = brandKeyOf(slide.src);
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

  // Greedy placement guarantees no linear adjacent duplicates, but the wrap
  // (last -> first) can still clash; fix that one seam with a safe swap.
  const n = result.length;
  if (brandKeyOf(result[0].src) === brandKeyOf(result[n - 1].src)) {
    const lastBrand = brandKeyOf(result[n - 1].src);
    for (let i = 1; i < n - 1; i++) {
      const a = brandKeyOf(result[i].src);
      if (a === lastBrand) continue;
      const prevA = brandKeyOf(result[i - 1].src);
      const nextA = brandKeyOf(result[i + 1].src);
      const prevLast = brandKeyOf(result[n - 2].src);
      if (lastBrand !== prevA && lastBrand !== nextA && a !== prevLast) {
        [result[i], result[n - 1]] = [result[n - 1], result[i]];
        break;
      }
    }
  }

  return result;
}

function HeroCarousel({ slides, onOpen }: { slides: Slide[]; onOpen: (slide: Slide) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 750);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  if (slides.length === 0) return null;

  const current = slides[index];
  const usedIndices = new Set([index]);
  const usedBrands = new Set([brandKeyOf(current.src)]);
  const pick1 = pickDifferentBrandSlide(slides, index, usedIndices, usedBrands);
  usedIndices.add(pick1.index);
  usedBrands.add(brandKeyOf(pick1.slide.src));
  const pick2 = pickDifferentBrandSlide(slides, index, usedIndices, usedBrands);
  const behind1 = pick1.slide;
  const behind2 = pick2.slide;
  const goPrev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div
      className="relative z-0 w-full max-w-[300px] mx-auto lg:mx-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ghost polaroids, real photos fanned symmetrically under the upright active card */}
      <div className="absolute inset-0 bg-[#FAF6F0] rounded-sm shadow-lg p-3 pb-6 translate-x-[-40px] translate-y-[18px] rotate-[-12deg] -z-20">
        <div className="relative w-full h-full rounded-[2px] overflow-hidden bg-[#0A0101]">
          <Image src={behind2.src} alt="" fill sizes="300px" className="object-cover" />
        </div>
      </div>
      <div className="absolute inset-0 bg-[#FAF6F0] rounded-sm shadow-lg p-3 pb-6 translate-x-[40px] translate-y-[18px] rotate-[12deg] -z-10">
        <div className="relative w-full h-full rounded-[2px] overflow-hidden bg-[#0A0101]">
          <Image src={behind1.src} alt="" fill sizes="300px" className="object-cover" />
        </div>
      </div>

      {/* Main polaroid, upright and centered */}
      <div className="relative bg-[#FAF6F0] rounded-sm shadow-2xl p-3 pb-6">
        <div className="relative aspect-[440/547]">
          <div className="absolute inset-0 rounded-[2px] overflow-hidden bg-[#0A0101]">
            {current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <Image
                key={current.src}
                src={current.src}
                alt={current.caption}
                fill
                sizes="(max-width: 1024px) 384px, 400px"
                priority
                className="object-cover"
              />
            )}

            {/* Expand button */}
            <button
              type="button"
              onClick={() => onOpen(current)}
              aria-label="View full size"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#140202] hover:bg-white transition-colors shadow-md"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Prev/next arrows, straddling the photo's own edges */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-[#FAF6F0] text-[#140202] flex items-center justify-center shadow-lg hover:bg-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-11 h-11 rounded-full bg-[#FAF6F0] text-[#140202] flex items-center justify-center shadow-lg hover:bg-white transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Caption, handwritten-style beneath the photo */}
        <p className="mt-3 text-center font-display italic text-[#140202] text-sm sm:text-base">
          {current.caption}
        </p>
      </div>

    </div>
  );
}

function Lightbox({ slide, onClose }: { slide: Slide; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm px-4 py-10 animate-fade-in"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#520000] hover:border-[#520000] transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative w-full max-w-lg max-h-[85vh] aspect-[440/547] rounded-2xl overflow-hidden border border-[#D7C3B1]/30 bg-[#0A0101] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {slide.type === "video" ? (
          <video
            src={slide.src}
            autoPlay
            loop
            controls
            playsInline
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <Image
            src={slide.src}
            alt={slide.caption}
            fill
            sizes="500px"
            className="object-contain"
          />
        )}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 py-4 pointer-events-none">
          <p className="text-white text-sm font-semibold tracking-wide">{slide.caption}</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [lightbox, setLightbox] = useState<Slide | null>(null);

  useEffect(() => {
    fetch("/api/hero-slides")
      .then((res) => res.json())
      .then((data: Slide[]) => setSlides(shuffleNoAdjacentBrands(data)))
      .catch(() => setSlides([]));
  }, []);

  return (
    <section className="relative pt-24 sm:pt-28 pb-8 sm:pb-10 lg:pt-0 lg:pb-0 lg:h-screen lg:flex lg:items-center overflow-hidden bg-gradient-to-br from-[#6B0A0A] via-[#520000] to-[#2A0202] text-[#FAF6F0]">
      {/* Cartographer's grid — a quiet textural backdrop */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#D7C3B1 1px, transparent 1px), linear-gradient(90deg, #D7C3B1 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#520000]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* Identity statement */}
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="font-display leading-[1.05] tracking-tight">
              <span className="block font-bold text-6xl sm:text-7xl lg:text-[72px] text-[#FAF6F0]">
                Social Media
              </span>
              <span className="block font-light text-4xl sm:text-5xl lg:text-[48px] text-[#D7C3B1]">
                Marketing Agency
              </span>
            </h1>
            <p className="mt-5 max-w-md mx-auto lg:mx-0 text-sm sm:text-base text-[#FAF6F0]/80 leading-relaxed">
              We help brands stand out, connect with their audience and grow through creative
              strategies, meaningful content and digital experiences that make an impact.
            </p>
          </div>

          {/* Single-slide carousel — sourced dynamically from
              public/images/hero-carousel */}
          <HeroCarousel slides={slides} onOpen={setLightbox} />
        </div>

        {/* Bottom micro-link to full portfolio gallery */}
        <div className="text-center mt-16 sm:mt-20">
          <p className="text-xs text-[#D7C3B1]/80">
            Want to see more?{" "}
            <Link
              href="/portfolio"
              className="font-bold text-[#FAF6F0] underline underline-offset-4 hover:text-white transition-colors ml-1"
            >
              View our full work →
            </Link>
          </p>
        </div>
      </div>

      {lightbox && <Lightbox slide={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  );
}
