"use client";

import React from "react";
import Image from "next/image";
import { EXACT_TEAM } from "@/lib/data";

export default function TeamGrid() {
  return (
    <section className="pt-28 sm:pt-36 pb-20 sm:pb-24 bg-[#FAF6F0] text-[#140202]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#520000] block mb-3">
            Meet The Team
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#140202] tracking-tight">
            The People Behind Axoyl.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {EXACT_TEAM.map((member) => (
            <div
              key={member.name}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#D7C3B1] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={member.image}
                alt={`${member.name} — ${member.role}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
