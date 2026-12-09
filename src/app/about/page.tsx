"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import TeamGrid from "@/components/TeamGrid";
import { ArrowUpRight } from "lucide-react";

interface StorySection {
  heading: string;
  paragraphs: string[];
  bullets?: { title: string; body: string }[];
  closing?: string;
}

const STORY_SECTIONS: StorySection[] = [
  {
    heading: "We Believe Good Business Should Do Good, Too.",
    paragraphs: [
      "At Axoyl Digital, we believe growth should mean more than numbers, followers or revenue. It should create opportunities, bring people together and leave a positive mark along the way.",
      "We're a team of creative thinkers, strategists and digital minds who want to help businesses grow while making room for something bigger: a more inclusive, responsible and opportunity-driven world.",
      "Because building brands is what we do. Building a better future is something we want to be part of.",
    ],
  },
  {
    heading: "More Than Just Digital Marketing",
    paragraphs: [
      "We know that behind every business is a person, a dream and a whole lot of hard work. That's why we approach every project with the understanding that we're not just helping brands get noticed. We're helping people turn their ideas into something real.",
      "Whether it's supporting a growing business, helping a new founder find their voice or giving a brand the confidence to reach a wider audience, we want our work to create meaningful opportunities.",
      "We believe the digital world should be accessible to everyone, not just those who already have a head start.",
    ],
  },
  {
    heading: "A Better Future Starts With Small Choices",
    paragraphs: [
      "Sustainability isn't just about the environment. It's also about the choices businesses make, the people they support and the kind of future they're helping create.",
      "As a digital-first agency, we're conscious of the way we work and the resources we use. We believe in making thoughtful choices, embracing digital solutions, reducing unnecessary paper use and building a working culture that values flexibility and collaboration.",
      "We're also big believers in helping businesses grow with purpose rather than chasing growth at any cost.",
      "For us, being responsible means staying mindful of the impact we make, even in the little things.",
    ],
  },
  {
    heading: "Creating More Space for Women to Grow",
    paragraphs: [
      "Talent has no gender, and neither should opportunity.",
      "We believe women deserve equal access to opportunities, the freedom to lead, the confidence to share their ideas and the support to build careers on their own terms.",
      "The digital industry has opened doors for women to explore creative careers, develop valuable skills and build independent professional lives. We want to be part of that progress.",
      "Through an inclusive team culture, opportunities to learn, creative ownership and room to grow, we want to contribute to an environment where women aren't simply included but are encouraged to take the lead.",
      "Because empowerment isn't just about giving someone a seat at the table. It's about making sure they have the confidence and opportunity to shape what happens next.",
    ],
  },
  {
    heading: "Making an Impact, One Opportunity at a Time",
    paragraphs: [
      "We don't believe making a difference always requires grand gestures. Sometimes, it starts with giving someone their first opportunity, helping a small business find its audience or creating an environment where people feel heard and valued.",
      "At Axoyl, we want to contribute by:",
    ],
    bullets: [
      {
        title: "Supporting small businesses",
        body: "Helping growing brands build their presence and compete in an increasingly digital world.",
      },
      {
        title: "Encouraging women in the workplace",
        body: "Creating opportunities for women to develop their skills, express their ideas and grow professionally.",
      },
      {
        title: "Making learning accessible",
        body: "Encouraging knowledge-sharing, collaboration and continuous learning within our team.",
      },
      {
        title: "Building an inclusive culture",
        body: "Valuing different perspectives, backgrounds and creative approaches.",
      },
      {
        title: "Working more consciously",
        body: "Making thoughtful digital-first choices and being mindful of the resources we use.",
      },
    ],
    closing:
      "We know there's always more to do, and we're open to learning, improving and finding better ways to make a difference.",
  },
  {
    heading: "Growth That Goes Beyond Business",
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

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202]">
      <Navbar onOpenQuote={() => setIsQuoteModalOpen(true)} />

      {/* Team grid with designations */}
      <TeamGrid />

      {/* Our story essay */}
      <section className="py-20 sm:py-24 bg-white border-t border-[#D7C3B1]/60">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {STORY_SECTIONS.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#520000] tracking-tight mb-5">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-[#5A4842] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-6 space-y-4">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.title} className="flex gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#520000] shrink-0" />
                      <p className="text-sm sm:text-base text-[#5A4842] leading-relaxed">
                        <span className="font-bold text-[#140202]">{bullet.title}:</span>{" "}
                        {bullet.body}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {section.closing && (
                <p className="mt-6 text-sm sm:text-base text-[#5A4842] leading-relaxed">
                  {section.closing}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 sm:py-28 bg-[#FAF6F0] text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-display italic text-2xl sm:text-4xl text-[#140202] tracking-tight mb-8">
            Let&apos;s grow something meaningful together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#520000] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#380000] transition-all shadow-lg"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </main>
  );
}
