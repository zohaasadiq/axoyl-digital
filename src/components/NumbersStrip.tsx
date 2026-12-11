"use client";

import React, { useState, useEffect, useRef } from "react";
import { Building2, Globe2, Eye, CalendarCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface MetricProps {
  label: string;
  targetValue: number;
  startValue?: number;
  prefix?: string;
  suffix?: string;
  icon: LucideIcon;
}

export function AnimatedMetric({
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
      className="group relative flex flex-col items-center sm:items-start gap-2 rounded-xl bg-[#520000] border border-[#FAF6F0]/10 px-4 py-4 sm:py-5 text-center sm:text-left cursor-pointer select-none transition-all duration-300 hover:-translate-y-1 hover:border-[#D7C3B1]/50 hover:shadow-lg"
    >
      <div className="w-8 h-8 rounded-lg bg-[#FAF6F0]/10 flex items-center justify-center group-hover:bg-[#D7C3B1]/20 transition-colors">
        <Icon className="w-4 h-4 text-[#D7C3B1]" />
      </div>

      <div className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#FAF6F0] tabular-nums leading-none">
        {prefix}
        {displayValue}
        {suffix}
      </div>
      <p className="text-[11px] sm:text-xs text-[#D7C3B1] group-hover:text-white transition-colors">
        {label}
      </p>
    </div>
  );
}

const METRICS: MetricProps[] = [
  { targetValue: 37, suffix: "+", label: "Brands Retained", icon: Building2 },
  { targetValue: 6, label: "Countries Served", icon: Globe2 },
  { targetValue: 2, suffix: "M+", label: "Organic Views Generated", icon: Eye },
  { targetValue: 2019, startValue: 2009, label: "Founded", icon: CalendarCheck },
];

const GRID_COLS_BY_COUNT: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};

export function StatLedger({ metrics = METRICS }: { metrics?: MetricProps[] }) {
  const gridCols = GRID_COLS_BY_COUNT[metrics.length] ?? "grid-cols-2 lg:grid-cols-4";
  return (
    <div className={`grid ${gridCols} gap-3 sm:gap-4`}>
      {metrics.map((metric) => (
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
