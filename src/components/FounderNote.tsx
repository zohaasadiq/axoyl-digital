"use client";

import { useEffect, useRef, useState } from "react";

function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export default function FounderNote() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="relative bg-[#F4ECE3] border-b border-[#D7C3B1]/50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          {/* Heading */}
          <div className="text-center">
            <span className="block w-10 h-px bg-[#520000]/40 mb-4 mx-auto" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-[#140202] leading-[1.1]">
              A note from our <span className="italic text-[#520000]">founder.</span>
            </h2>
          </div>

          {/* The letter */}
          <div
            ref={ref}
            className={`relative w-full max-w-lg mx-auto transition-all duration-1000 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Tape */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#D7C3B1]/70 rotate-[-3deg] z-10 shadow-sm"
              aria-hidden="true"
            />

            <article className="relative bg-[#FFFDF9] rounded-sm border border-[#D7C3B1]/60 shadow-[0_24px_60px_-20px_rgba(82,0,0,0.25)] px-6 py-7 sm:px-8 sm:py-8 lg:rotate-[-0.6deg]">
              {/* Oversized quote mark */}
              <span
                className="absolute top-2 left-4 sm:left-8 font-display text-[4rem] sm:text-[4.5rem] leading-none text-[#520000]/10 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <div className="relative">
                <p className="font-display text-lg sm:text-xl leading-snug text-[#140202] tracking-tight">
                  People say you shouldn&apos;t bring your heart to work.{" "}
                  <span className="italic text-[#520000]">I believe the opposite.</span>
                </p>

                <p className="mt-3 text-sm text-[#5A4842] leading-relaxed">
                  When someone trusts you with their brand, they&apos;re trusting you with their
                  money, their time and their dreams.{" "}
                  <mark className="bg-transparent bg-[linear-gradient(transparent_55%,rgba(215,195,177,0.75)_55%)] text-[#140202] font-medium px-0.5">
                    That is exactly where your heart belongs.
                  </mark>
                </p>

                <p className="mt-2.5 text-sm text-[#5A4842] leading-relaxed">
                  At Axoyl, we go the extra mile because we care about every brand we work with. We
                  give it the right marketing, the right voice and a little bit of life. And when our
                  clients grow, it never feels like just another project. It feels like a personal
                  win.
                </p>

                <p className="mt-4 font-display italic text-lg text-[#520000] tracking-tight">
                  We grow together.
                </p>
                <p className="mt-0.5 text-sm text-[#5A4842] leading-relaxed">
                  That&apos;s the only way I know how to work.
                </p>

                {/* Signature */}
                <div className="mt-5">
                  <div>
                    <p className="font-display italic text-xl text-[#140202] tracking-tight">
                      Esha Rafaqat
                    </p>
                    <svg
                      viewBox="0 0 240 20"
                      className="w-32 h-3 -mt-0.5"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 14 C 40 4, 80 18, 120 10 S 200 4, 238 12"
                        stroke="#520000"
                        strokeWidth="2"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1"
                        strokeDashoffset={1}
                        className={inView ? "animate-signature-draw motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]" : ""}
                      />
                    </svg>
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A4842]">
                      Founder &amp; Creative Director
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
