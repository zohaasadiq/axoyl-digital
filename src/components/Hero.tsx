"use client";

import Link from "next/link";

const BADGE_TEXT = "WOMAN-FOUNDED · GROWING BRANDS WORLDWIDE · ";

const TICKER_TAGS = ["STRATEGY", "IDENTITY", "CONTENT", "PAID GROWTH", "MARKETING"];

function SpinningBadge() {
  return (
    <div className="hidden sm:block w-28 h-28 lg:w-40 lg:h-40 shrink-0" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_18s_linear_infinite]">
        <defs>
          <path id="badge-circle" d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0" />
        </defs>
        <text fontSize="12" className="fill-[#f3eadf] font-sans font-medium uppercase">
          <textPath href="#badge-circle" textLength="500" lengthAdjust="spacing">{BADGE_TEXT}</textPath>
        </text>
      </svg>
    </div>
  );
}

export default function Hero({ onOpenAudit }: { onOpenAudit?: () => void }) {
  return (
    <section className="relative min-h-screen lg:h-screen flex flex-col overflow-hidden bg-[#520000] text-[#f3eadf] pt-28 lg:pt-32">
      {/* Faint grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#d8b4a8 1px, transparent 1px), linear-gradient(90deg, #d8b4a8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative flex-1 min-h-0 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-4">
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="block text-[11px] sm:text-xs font-normal uppercase tracking-[0.3em] text-[#f3eadf]/90">
                Now welcoming new brands for 2027
              </span>

              <h1 className="mt-5 lg:mt-[2.5vh] font-display tracking-tight leading-[0.92] text-4xl sm:text-6xl lg:text-[min(5.75rem,10.5vh)]">
                <span className="block font-normal text-[#f3eadf]">Fast ideas.</span>
                <span className="block font-normal text-[#f3eadf]">Faster execution.</span>
                <span className="block italic font-normal text-[#e8b8bd]">Real growth.</span>
              </h1>
            </div>
            <SpinningBadge />
          </div>

          <p className="mt-8 lg:mt-[4vh] max-w-md text-base lg:text-[17px] font-light text-[#f3eadf]/90 leading-relaxed">
            The agency brands want to be seen with. We give yours a soul, move at the speed of
            the internet, and grow it like it&apos;s our own.
          </p>

          <div className="mt-8 lg:mt-[4vh] flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4 lg:gap-5">
              <button
                type="button"
                onClick={onOpenAudit}
                className="px-8 lg:px-9 py-4 lg:py-5 rounded-[3px] text-xs lg:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#520000] bg-[#f3eadf] hover:bg-white transition-colors"
              >
                Let&apos;s grow together
              </button>
              <Link
                href="/portfolio"
                className="px-10 lg:px-14 py-4 lg:py-5 rounded-[3px] text-xs lg:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#520000] bg-[#f3eadf] hover:bg-white transition-colors"
              >
                View our work
              </Link>
            </div>
            <span className="text-[11px] sm:text-xs font-normal uppercase tracking-[0.25em] text-[#f3eadf]">
              40+ Brands · 5 Markets · Since 2019
            </span>
          </div>
        </div>
      </div>

      {/* Bottom ticker */}
      <div className="relative border-t border-[#d8b4a8]/20 py-5 overflow-hidden">
        <div className="flex w-max animate-marquee-left">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0">
              {TICKER_TAGS.map((tag, idx) => (
                <span
                  key={`${copy}-${idx}`}
                  className="flex items-center text-[11px] sm:text-xs font-normal uppercase tracking-[0.3em] text-[#f3eadf]/90 pl-8"
                >
                  {tag}
                  <span className="ml-8 text-[#f3eadf]/50">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
