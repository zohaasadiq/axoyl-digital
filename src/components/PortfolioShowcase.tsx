"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLIENT_CASE_STUDIES, type ClientCaseStudy } from "@/lib/data";
import { useProjects } from "@/lib/hooks/useSiteContent";

function PortfolioCard({ study }: { study: ClientCaseStudy }) {
  return (
    <Link href={`/portfolio/${study.id}`} className="group block">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#140202] border border-[#D7C3B1]">
        <Image
          src={study.images[0]}
          alt={study.name}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-[#140202]">
        {study.name}
      </h3>
      <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#5A4842]">
        {study.service}
      </p>

      <span className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#520000] text-white text-xs font-bold uppercase tracking-wider transition-colors group-hover:bg-[#380000]">
        <span>View Project</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
    </Link>
  );
}

export default function PortfolioShowcase() {
  const projects = useProjects(CLIENT_CASE_STUDIES);

  return (
    <section className="py-20 sm:py-24 bg-[#FAF6F0] text-[#140202]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-16">
          {/* Sticky intro column */}
          <div className="lg:sticky lg:top-32 lg:self-start mb-12 lg:mb-0">
            <h1 className="font-display tracking-tight leading-[1.15]">
              <span className="block font-bold text-3xl sm:text-4xl text-[#140202]">
                Proof over promises.
              </span>
              <span className="block font-light text-2xl sm:text-3xl text-[#520000] mt-1">
                Brands we&apos;ve grown.
              </span>
            </h1>
            <p className="mt-5 max-w-xs text-sm text-[#5A4842] leading-relaxed">
              From full-service social media management to influencer campaigns, paid
              ads and brand design — here&apos;s the work behind the results.
            </p>
          </div>

          {/* Scrolling card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-14">
            {projects.map((study) => (
              <PortfolioCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
