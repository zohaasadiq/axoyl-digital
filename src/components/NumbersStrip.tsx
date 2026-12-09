"use client";

import React, { useState, useEffect, useRef } from "react";
import { Building2, Globe2, Eye, CalendarCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface MetricProps {
  label: string;
  targetValue: number;
  startValue?: number;
  prefix?: string;
  suffix?: string;
  icon: LucideIcon;
}

function AnimatedMetric({
  label,
  targetValue,
  startValue = 0,
  prefix = "",
  suffix = "",
  icon: Icon,
}: MetricProps) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const animFrameRef = useRef<number | null>(null);

  const runCountAnimation = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    const duration = 900;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);

      if (targetValue <= 10 && startValue === 0) {
        const step = Math.min(Math.floor(progress * (targetValue + 1)), targetValue);
        setDisplayValue(step);
      } else {
        const range = targetValue - startValue;
        const current = Math.round(startValue + ease * range);
        setDisplayValue(current);
      }

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(update);
      } else {
        setDisplayValue(targetValue);
        animFrameRef.current = null;
      }
    };

    setDisplayValue(startValue);
    animFrameRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    runCountAnimation();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <div
      onMouseEnter={runCountAnimation}
      onClick={runCountAnimation}
      className="group relative flex flex-col items-center sm:items-start gap-3 rounded-2xl bg-[#520000] border border-[#FAF6F0]/10 px-6 py-7 sm:py-8 text-center sm:text-left cursor-pointer select-none transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D7C3B1]/50 hover:shadow-xl"
    >
      <div className="w-11 h-11 rounded-xl bg-[#FAF6F0]/10 flex items-center justify-center group-hover:bg-[#D7C3B1]/20 transition-colors">
        <Icon className="w-5 h-5 text-[#D7C3B1]" />
      </div>

      <div className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#FAF6F0] tabular-nums leading-none">
        {prefix}
        {displayValue}
        {suffix}
      </div>
      <p className="text-xs sm:text-sm text-[#D7C3B1] group-hover:text-white transition-colors">
        {label}
      </p>
    </div>
  );
}

const METRICS: MetricProps[] = [
  { targetValue: 37, suffix: "+", label: "Brands retained", icon: Building2 },
  { targetValue: 6, label: "Countries served", icon: Globe2 },
  { targetValue: 2, suffix: "M+", label: "Organic views generated", icon: Eye },
  { targetValue: 2019, startValue: 2009, label: "Founded", icon: CalendarCheck },
];

export function StatLedger() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {METRICS.map((metric) => (
        <AnimatedMetric key={metric.label} {...metric} />
      ))}
    </div>
  );
}

export default function NumbersStrip() {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF6F0] text-[#140202]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StatLedger />
      </div>
    </section>
  );
}
