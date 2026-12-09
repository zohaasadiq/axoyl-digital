"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Video, X } from "lucide-react";

type Slide = {
  type: "image" | "video";
  file: string;
  caption: string;
};

const SLIDES: Slide[] = [
  { type: "image", file: "01-loomi-deliveroo.png", caption: "Loomi" },
  { type: "image", file: "02-adoro-amalfi.png", caption: "Adoro Amalfi" },
  { type: "image", file: "03-skinsation-giveaway.png", caption: "Skinsation" },
  { type: "image", file: "04-northstar-ad.png", caption: "NorthStar Group" },
  { type: "image", file: "05-toebeansters-new-drop.png", caption: "Toebeansters" },
  { type: "image", file: "06-zamzam-stats.png", caption: "Zam Zam" },
  { type: "image", file: "07-skincare-serum.png", caption: "Skincare client" },
  { type: "video", file: "08-dekco-construction-ad.mp4", caption: "Dekco Construction" },
  { type: "video", file: "09-flyseekers-ad.mp4", caption: "Fly Seekers" },
  { type: "video", file: "10-halloween-black-magic-margarita.mp4", caption: "Black Magic Margarita" },
];

// A continuous fan that rises and dips in a smooth, unbroken wave as the row
// scrolls — pivoting from the bottom of each card, like a spread hand of
// cards in motion. Using one full period across the unique set means the
// wave lines up perfectly where the duplicated row loops, so the marquee
// (the same technique as the "Trusted by Brands" strip) never shows a seam.
const FAN_MAX_ROTATE = 15; // degrees at the wave's peak

function fanTransform(idx: number, period: number) {
  const curve = Math.sin((idx / period) * Math.PI * 2);
  const rotate = curve * FAN_MAX_ROTATE;
  const zIndex = Math.round((1 - Math.abs(curve)) * 10);
  return { rotate, zIndex };
}

function FilmstripCard({
  slide,
  onOpen,
  priority,
  idx,
  period,
}: {
  slide: Slide;
  onOpen: (slide: Slide) => void;
  priority?: boolean;
  idx: number;
  period: number;
}) {
  const { rotate, zIndex } = fanTransform(idx, period);

  return (
    <button
      type="button"
      onClick={() => onOpen(slide)}
      aria-label={`View ${slide.caption}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "bottom center",
        zIndex,
      }}
      className="relative w-32 h-44 sm:w-40 sm:h-52 lg:w-44 lg:h-56 rounded-2xl overflow-hidden bg-[#0A0101] shrink-0 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.5)] transition-[filter] duration-300 hover:brightness-110 cursor-pointer text-left"
    >
      {slide.type === "video" ? (
        <video
          src={`/images/work-slideshow/${slide.file}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <Image
          src={`/images/work-slideshow/${slide.file}`}
          alt={slide.caption}
          fill
          sizes="208px"
          priority={priority}
          className="object-cover"
        />
      )}

      {/* Media type badge */}
      <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center">
        {slide.type === "video" ? (
          <Video className="w-3 h-3 text-white" />
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent px-3 py-3">
        <p className="text-white text-[11px] sm:text-xs font-semibold tracking-wide truncate">
          {slide.caption}
        </p>
      </div>
    </button>
  );
}

function WorkFilmstrip({ onOpen }: { onOpen: (slide: Slide) => void }) {
  const ROW = [...SLIDES, ...SLIDES];

  return (
    <div className="relative w-full overflow-hidden pt-2 pb-10 sm:pb-12">
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-[#140202] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-[#140202] to-transparent z-20 pointer-events-none" />

      <div className="flex animate-marquee-left items-end gap-3 sm:gap-4">
        {ROW.map((slide, idx) => (
          <FilmstripCard
            key={`${slide.file}-${idx}`}
            slide={slide}
            onOpen={onOpen}
            priority={idx < SLIDES.length}
            idx={idx}
            period={SLIDES.length}
          />
        ))}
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
            src={`/images/work-slideshow/${slide.file}`}
            autoPlay
            loop
            controls
            playsInline
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <Image
            src={`/images/work-slideshow/${slide.file}`}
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
  const [lightbox, setLightbox] = useState<Slide | null>(null);

  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden bg-[#140202] text-[#FAF6F0]">
      {/* Cartographer's grid — a quiet textural backdrop */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#D7C3B1 1px, transparent 1px), linear-gradient(90deg, #D7C3B1 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#520000]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Identity statement — centered */}
        <div className="max-w-3xl mx-auto mb-14 sm:mb-16 text-center animate-fade-in">
          <h1 className="font-display leading-[1.05] tracking-tight">
            <span className="block font-bold text-6xl sm:text-7xl lg:text-[84px] text-[#FAF6F0]">
              Social Media
            </span>
            <span className="block font-light text-4xl sm:text-5xl lg:text-[56px] text-[#D7C3B1]">
              Marketing Agency
            </span>
          </h1>
        </div>
      </div>

      {/* Work filmstrip — full-bleed horizontal scroll */}
      <WorkFilmstrip onOpen={setLightbox} />

      {/* Bottom micro-link to full portfolio gallery */}
      <div className="relative text-center mt-10 sm:mt-12">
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

      {lightbox && <Lightbox slide={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  );
}
