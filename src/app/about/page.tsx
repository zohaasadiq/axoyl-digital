"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import TeamGrid, { FounderSpotlight } from "@/components/TeamGrid";
import FounderNote from "@/components/FounderNote";
import { CONTACT_INFO_FALLBACK } from "@/lib/data";
import { useContactInfo } from "@/lib/hooks/useSiteContent";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Lightbulb,
  Leaf,
  Target,
  TrendingUp,
  HeartHandshake,
  BookOpen,
  Users,
  LucideIcon,
} from "lucide-react";

interface StorySection {
  heading: string;
  paragraphs: string[];
  icon: LucideIcon;
  bullets?: { title: string; body: string; icon: LucideIcon }[];
  closing?: string;
}

const STORY_SECTIONS: StorySection[] = [
  {
    heading: "We Believe Good Business Should Do Good, Too.",
    icon: Sparkles,
    paragraphs: [
      "At Axoyl Digital, we believe growth should mean more than numbers, followers or revenue. It should create opportunities, bring people together and leave a positive mark along the way.",
      "We're a team of creative thinkers, strategists and digital minds who want to help businesses grow while making room for something bigger: a more inclusive, responsible and opportunity-driven world.",
      "Because building brands is what we do. Building a better future is something we want to be part of.",
    ],
  },
  {
    heading: "More Than Just Digital Marketing",
    icon: Lightbulb,
    paragraphs: [
      "We know that behind every business is a person, a dream and a whole lot of hard work. That's why we approach every project with the understanding that we're not just helping brands get noticed. We're helping people turn their ideas into something real.",
      "Whether it's supporting a growing business, helping a new founder find their voice or giving a brand the confidence to reach a wider audience, we want our work to create meaningful opportunities.",
      "We believe the digital world should be accessible to everyone, not just those who already have a head start.",
    ],
  },
  {
    heading: "A Better Future Starts With Small Choices",
    icon: Leaf,
    paragraphs: [
      "Sustainability isn't just about the environment. It's also about the choices businesses make, the people they support and the kind of future they're helping create.",
      "As a digital-first agency, we're conscious of the way we work and the resources we use. We believe in making thoughtful choices, embracing digital solutions, reducing unnecessary paper use and building a working culture that values flexibility and collaboration.",
      "We're also big believers in helping businesses grow with purpose rather than chasing growth at any cost.",
      "For us, being responsible means staying mindful of the impact we make, even in the little things.",
    ],
  },
  {
    heading: "Making an Impact, One Opportunity at a Time",
    icon: Target,
    paragraphs: [
      "We don't believe making a difference always requires grand gestures. Sometimes, it starts with giving someone their first opportunity, helping a small business find its audience or creating an environment where people feel heard and valued.",
      "At Axoyl, we want to contribute by:",
    ],
    bullets: [
      {
        title: "Supporting small businesses",
        body: "Helping growing brands build their presence and compete in an increasingly digital world.",
        icon: TrendingUp,
      },
      {
        title: "Encouraging women in the workplace",
        body: "Creating opportunities for women to develop their skills, express their ideas and grow professionally.",
        icon: HeartHandshake,
      },
      {
        title: "Making learning accessible",
        body: "Encouraging knowledge-sharing, collaboration and continuous learning within our team.",
        icon: BookOpen,
      },
      {
        title: "Building an inclusive culture",
        body: "Valuing different perspectives, backgrounds and creative approaches.",
        icon: Users,
      },
      {
        title: "Working more consciously",
        body: "Making thoughtful digital-first choices and being mindful of the resources we use.",
        icon: Leaf,
      },
    ],
    closing:
      "We know there's always more to do, and we're open to learning, improving and finding better ways to make a difference.",
  },
  {
    heading: "Growth That Goes Beyond Business",
    icon: TrendingUp,
    paragraphs: [
      "We want to build a company that people are proud to work with, grow alongside and be associated with.",
      "A company that values creativity as much as character, people as much as performance and purpose as much as progress.",
      "We're still growing, still learning and still finding new ways to make our work matter.",
      "And we'd like to think that the best part of our journey isn't just the brands we'll build, but the positive impact we'll create along the way.",
    ],
  },
];

export default function AboutPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const contact = useContactInfo(CONTACT_INFO_FALLBACK);

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I'd like to talk about my brand."
  )}`;

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202]">
      <Navbar onOpenQuote={() => setIsQuoteModalOpen(true)} />

      {/* Dark editorial hero */}
      <section className="relative pt-40 sm:pt-48 pb-20 sm:pb-28 bg-[#520000] text-[#FAF6F0] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#D7C3B1 1px, transparent 1px), linear-gradient(90deg, #D7C3B1 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-black/30 rounded-full blur-[150px] pointer-events-none"
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D7C3B1] font-bold block mb-5">
            Our Story
          </span>
          <h1 className="text-balance text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.05]">
            Good business should do good, too.
          </h1>
          <p className="mt-7 text-base sm:text-lg text-[#D7C3B1]/90 leading-relaxed max-w-xl mx-auto">
            A few words on why we started Axoyl, how we work, and the kind of agency we&apos;re
            trying to build.
          </p>
        </div>
      </section>

      {/* Story — alternating editorial layout */}
      <section className="bg-white">
        {STORY_SECTIONS.map((section, idx) => {
          const tinted = idx % 2 === 1;
          return (
            <div
              key={section.heading}
              className={`border-b border-[#D7C3B1]/50 ${tinted ? "bg-[#F4ECE3]" : "bg-white"}`}
            >
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#140202] tracking-tight mb-6 max-w-2xl">
                  {section.heading}
                </h2>

                <div className="space-y-4 max-w-2xl">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-sm sm:text-base text-[#5A4842] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                    {section.bullets.map((bullet) => {
                      const BulletIcon = bullet.icon;
                      return (
                        <div
                          key={bullet.title}
                          className="flex gap-3 p-4 rounded-xl bg-white border border-[#D7C3B1]/60"
                        >
                          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#520000] shrink-0">
                            <BulletIcon className="w-4 h-4 text-[#D7C3B1]" />
                          </span>
                          <p className="text-sm text-[#5A4842] leading-relaxed">
                            <span className="font-bold text-[#140202] block">
                              {bullet.title}
                            </span>
                            {bullet.body}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {section.closing && (
                  <p className="mt-6 text-sm sm:text-base text-[#5A4842] leading-relaxed max-w-2xl">
                    {section.closing}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* A note from our founder */}
      <FounderNote />

      {/* Founder spotlight: prominent, Esha only */}
      <FounderSpotlight onOpenBooking={() => setIsQuoteModalOpen(true)} />

      {/* Rest of the team, displayed right below the founder */}
      <TeamGrid />

      {/* Featured pull-quote band */}
      <section className="py-20 sm:py-28 bg-[#520000]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-3xl sm:text-5xl text-[#FAF6F0] leading-snug tracking-tight">
            Talent has no gender, and neither should opportunity.
          </p>
          <span className="block mt-6 text-xs uppercase tracking-widest text-[#D7C3B1] font-bold">
            Creating more space for women to grow
          </span>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 sm:py-28 bg-[#FAF6F0] text-center border-t border-[#D7C3B1]/60">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-display italic text-2xl sm:text-4xl text-[#140202] tracking-tight mb-8">
            Let&apos;s grow something meaningful together.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#520000] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#380000] transition-all shadow-lg"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white border border-[#D7C3B1] text-[#140202] text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-[#520000] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp us</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </main>
  );
}
