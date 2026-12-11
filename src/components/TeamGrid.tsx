"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle, ArrowUpRight, Quote } from "lucide-react";
import { EXACT_TEAM, CONTACT_INFO_FALLBACK } from "@/lib/data";
import { useTeamMembers, useContactInfo } from "@/lib/hooks/useSiteContent";

interface FounderSpotlightProps {
  onOpenBooking: () => void;
}

export function FounderSpotlight({ onOpenBooking }: FounderSpotlightProps) {
  const members = useTeamMembers(EXACT_TEAM);
  const contact = useContactInfo(CONTACT_INFO_FALLBACK);
  const FOUNDER = members.find((m) => m.isFounder) ?? members[0];
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Esha, I'd like to book a 20-minute call to discuss my brand's social media."
  )}`;

  return (
    <section className="relative pt-14 sm:pt-16 pb-6 sm:pb-8 bg-[#FAF6F0] text-[#FAF6F0]">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] bg-[#520000] border border-black/10 shadow-2xl p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#D7C3B1 1px, transparent 1px), linear-gradient(90deg, #D7C3B1 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-black/25 rounded-full blur-[140px] pointer-events-none"
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <Quote className="w-8 h-8 text-[#D7C3B1] mb-4 mx-auto lg:mx-0" />
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D7C3B1] bg-white/5 px-3 py-1.5 rounded-full border border-[#D7C3B1]/20 mb-4">
                {FOUNDER.tag}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight mb-2">
                {FOUNDER.name}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#D7C3B1] mb-5">
                {FOUNDER.role}
              </p>
              <p className="font-display italic text-lg sm:text-xl text-[#FAF6F0] leading-snug max-w-xl mx-auto lg:mx-0">
                {FOUNDER.bioIntro}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#D7C3B1]/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {FOUNDER.bioBody}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#140202] bg-white hover:bg-[#D7C3B1] transition-all transform hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2"
                >
                  <span>Book a 20-minute call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-white/5 border border-white/20 hover:border-white/50 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Esha</span>
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-xl mx-auto w-full max-w-[200px] lg:max-w-none">
              <Image
                src={FOUNDER.image}
                alt={`${FOUNDER.name} — ${FOUNDER.role}`}
                fill
                sizes="(max-width: 1024px) 200px, 260px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TeamGrid() {
  const members = useTeamMembers(EXACT_TEAM);
  const restOfTeam = members.filter((m) => !m.isFounder);

  return (
    <section className="pt-6 sm:pt-8 pb-20 sm:pb-28 bg-[#FAF6F0] text-[#140202]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#520000] block mb-3">
            Meet The Team
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#140202] tracking-tight">
            The Rest Of The Crew.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {restOfTeam.map((member) => (
            <div
              key={member.id}
              className="group flex gap-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#520000]/30"
            >
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-[#D7C3B1] shrink-0">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="128px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-[#140202]">{member.name}</p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#520000] mb-2.5">
                  {member.role}
                </p>
                <p className="text-sm font-semibold text-[#140202] leading-relaxed">
                  {member.bioIntro}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#5A4842] leading-relaxed">
                  {member.bioBody}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
