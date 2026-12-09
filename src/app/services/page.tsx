"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import {
  Smartphone,
  Video,
  Users,
  Megaphone,
  BarChart3,
  Building2,
  UserCheck,
  Palette,
  MessageCircle,
  Clapperboard,
  Target,
  UserRound,
  Mail,
} from "lucide-react";
import { WE_DEAL_IN, UNMATCHED_SOLUTIONS, EXACT_CONTACT } from "@/lib/data";

const UNMATCHED_SOLUTIONS_ICONS = [Palette, Clapperboard, Target, Users, UserRound, Mail];

const ICON_CLASS = "w-6 h-6 text-[#D7C3B1] group-hover:text-white transition-colors";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  smm: <Smartphone className={ICON_CLASS} />,
  "content-creation": <Video className={ICON_CLASS} />,
  campaigns: <Megaphone className={ICON_CLASS} />,
  engagement: <MessageCircle className={ICON_CLASS} />,
  influencer: <Users className={ICON_CLASS} />,
  analytics: <BarChart3 className={ICON_CLASS} />,
  "corporate-branding": <Building2 className={ICON_CLASS} />,
  "personal-branding": <UserCheck className={ICON_CLASS} />,
};

const DETAILED_SERVICES_BREAKDOWN = [
  {
    id: "smm",
    number: "01",
    title: "Social Media Management (SMM)",
    tier: "PRIMARY FLAGSHIP",
    desc: "Our core primary specialty. Complete end-to-end management of your social presence across Instagram, TikTok, and LinkedIn so your brand stays in the feed and at the forefront of the conversation.",
    deliverables: [
      "Custom monthly content strategy and aesthetic moodboards",
      "Daily posting schedule and multi-platform publishing",
      "Active DM engagement & audience community management",
      "Hashtag optimization and algorithm distribution tracking",
      "Comprehensive monthly growth and performance review",
    ],
  },
  {
    id: "content-creation",
    number: "02",
    title: "Content Creation",
    tier: "PRIMARY SPECIALTY",
    desc: "Scroll-stopping short-form reels, high-aesthetic carousels, and visual storytelling engineered with viral hooks to maximize organic non-follower reach and watch-time retention.",
    deliverables: [
      "Concept ideation, scriptwriting & viral hook generation",
      "Dynamic pacing, sound design & trending audio pairing",
      "High-contrast luxury color grading and typography titles",
      "Custom carousel layouts & branded story assets",
      "A/B cover image testing for profile grid aesthetics",
    ],
  },
  {
    id: "campaigns",
    number: "03",
    title: "Social Media Campaigns",
    tier: "PRIMARY SPECIALTY",
    desc: "Strategic viral campaign rollouts engineered around product drops, seasonal milestones, and brand announcements that convert casual viewers into paying advocates.",
    deliverables: [
      "Campaign concept and creative roadmap planning",
      "Multi-week rollout schedule across all channels",
      "Hashtag challenges and audience participation funnels",
      "Coordinated creator push and influencer synchronization",
      "Real-time campaign analytics and conversion monitoring",
    ],
  },
  {
    id: "engagement",
    number: "04",
    title: "Audience Engagement",
    tier: "PRIMARY SPECIALTY",
    desc: "Proactive community management that builds loyal brand advocates. We turn comment sections and DMs into authentic relationship pipelines.",
    deliverables: [
      "Fast response protocol for customer queries and DMs",
      "Active outreach to target accounts and industry peers",
      "Story Q&As, polls, and interactive audience widgets",
      "Comment moderation and brand voice alignment",
      "User-generated content (UGC) curation and resharing",
    ],
  },
  {
    id: "influencer",
    number: "05",
    title: "Influencer Marketing",
    tier: "SECONDARY SOLUTION",
    desc: "Curated creator partnerships across Pakistan, the USA, and UAE. From onboarding to contract management and gifting campaigns.",
    deliverables: [
      "Vetted influencer rosters in Pakistan, USA, and UAE",
      "Creator onboarding, contract management & rate vetting",
      "Creative briefs ensuring brand aesthetic compliance",
      "Gifting fulfillment and unboxing coordination",
      "Campaign ROI tracking and usage rights management",
    ],
  },
  {
    id: "analytics",
    number: "06",
    title: "Analytics and Reporting",
    tier: "SECONDARY SOLUTION",
    desc: "Transparent, data-backed insights. We track real business impact: impressions, reach acceleration, profile visits, and inquiry velocity.",
    deliverables: [
      "Bi-weekly and monthly performance dashboards",
      "Before vs. After metric breakdowns (as featured in Page 18)",
      "Reel retention curves and hook analysis",
      "Audience demographic and geo-location breakdown",
      "Actionable recommendations for next month's sprint",
    ],
  },
  {
    id: "corporate-branding",
    number: "07",
    title: "Corporate Branding",
    tier: "SECONDARY SOLUTION",
    desc: "Bespoke brand identity systems that command authority. From luxury typography pairings to feed grids and digital collateral.",
    deliverables: [
      "Brand identity guidelines and color palette architecture",
      "Typography system design (TAN Pearl & Inter pairings)",
      "Instagram aesthetic grid layouts & highlight icons",
      "Presentation pitch decks and corporate collateral",
      "Packaging and print media design",
    ],
  },
  {
    id: "personal-branding",
    number: "08",
    title: "Personal Branding",
    tier: "SECONDARY SOLUTION",
    desc: "Executive personal branding for founders, CEOs, and clinic medical directors to establish thought-leadership and attract high-ticket opportunities.",
    deliverables: [
      "Founder narrative architecture and positioning pillars",
      "Thought-leadership copywriting for LinkedIn and Instagram",
      "Behind-the-scenes founder video scripting",
      "Podcast and media interview placement support",
      "Direct consultation booking funnel integration",
    ],
  },
];

export default function ServicesPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202]">
      <Navbar onOpenQuote={() => setIsQuoteModalOpen(true)} />

      {/* Page 02: 4 Pillars Breakdown */}
      <section className="pt-40 sm:pt-48 pb-24 bg-[#F4ECE3] border-b border-[#D7C3B1]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#520000] font-bold block mb-2">
              Marketing Solutions
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#140202] tracking-tight">
              Unmatched Marketing Solutions at Axoyl Digital
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {UNMATCHED_SOLUTIONS.map((sol, idx) => {
              const Icon = UNMATCHED_SOLUTIONS_ICONS[idx];
              return (
                <div
                  key={idx}
                  className="group rounded-2xl bg-white border border-[#D7C3B1] hover:border-[#520000] p-6 sm:p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF6F0] border border-[#D7C3B1] group-hover:bg-[#520000] group-hover:border-[#520000] transition-colors mb-5">
                    <Icon className="w-5 h-5 text-[#520000] group-hover:text-white transition-colors" />
                  </span>
                  <span className="font-serif text-lg sm:text-xl font-bold text-[#140202] leading-snug">
                    {sol.title}
                  </span>
                  <p className="mt-2.5 text-sm text-[#5A4842] leading-relaxed">
                    {sol.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Page 03: "WE DEAL IN" Detailed 8-Service Grid */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#520000] font-bold block mb-2">
              Full Scope
            </span>
            <h2 className="text-4xl sm:text-6xl font-display font-bold text-[#140202] tracking-tight">
              We deal in<span className="text-[#520000]">.</span>
            </h2>
            <p className="mt-4 text-base text-[#5A4842] font-normal">
              We specialize in providing top-tier services to elevate your online presence and brand identity. Explore each service track below:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {DETAILED_SERVICES_BREAKDOWN.map((service) => (
              <div
                key={service.id}
                className="group rounded-2xl bg-[#520000] hover:bg-[#380000] border border-[#FAF6F0]/10 hover:border-[#D7C3B1]/50 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF6F0]/10 group-hover:bg-[#D7C3B1]/20 transition-colors">
                    {SERVICE_ICONS[service.id]}
                  </span>
                  <span className="text-xs font-bold text-[#D7C3B1]">{service.number}</span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                  {service.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Day Onboarding Timeline */}
      <section className="py-24 bg-[#F4ECE3] border-t border-[#D7C3B1]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#520000] block mb-2">
              Onboarding Velocity
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#140202] tracking-tight">
              From Discovery to{" "}
              <span className="italic font-normal text-[#520000]">Live Feed Publishing</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm">
              <span className="text-2xl font-serif font-bold text-[#520000] block mb-1">Day 01</span>
              <h4 className="text-base font-serif font-bold text-[#140202] mb-2">Brand Discovery</h4>
              <p className="text-xs text-[#5A4842] leading-relaxed">
                Initial intake call with Esha, target audience segmentation, and tone-of-voice alignment.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm">
              <span className="text-2xl font-serif font-bold text-[#520000] block mb-1">Day 02 - 03</span>
              <h4 className="text-base font-serif font-bold text-[#140202] mb-2">Moodboard &amp; Strategy</h4>
              <p className="text-xs text-[#5A4842] leading-relaxed">
                Aesthetic grid curation, viral video hook ideation, and initial 30-day content calendar build.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm">
              <span className="text-2xl font-serif font-bold text-[#520000] block mb-1">Day 04</span>
              <h4 className="text-base font-serif font-bold text-[#140202] mb-2">Client Approval</h4>
              <p className="text-xs text-[#5A4842] leading-relaxed">
                Interactive review session, feedback implementation, and caption/hashtag finalization.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm">
              <span className="text-2xl font-serif font-bold text-[#520000] block mb-1">Day 05+</span>
              <h4 className="text-base font-serif font-bold text-[#140202] mb-2">Live Publishing &amp; SMM</h4>
              <p className="text-xs text-[#5A4842] leading-relaxed">
                Scheduled multi-platform publishing begins alongside proactive community DM management.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </main>
  );
}
