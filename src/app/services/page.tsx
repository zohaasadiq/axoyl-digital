"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { StatLedger } from "@/components/NumbersStrip";
import {
  Smartphone,
  Palette,
  Clapperboard,
  Target,
  Users,
  UserRound,
  Mail,
  Search,
  Compass,
  PenTool,
  RefreshCw,
  Rocket,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceDetail {
  number: string;
  title: string;
  tagline: string;
  description: string[];
  deliverables: string[];
  approach: string[];
  icon: LucideIcon;
}

const SERVICES: ServiceDetail[] = [
  {
    number: "01",
    title: "Social Media Management",
    tagline: "Your brand deserves more than just another post on the feed.",
    description: [
      "Social media is where people discover brands, form opinions and decide who they want to engage with. We help businesses turn their social platforms into spaces that attract attention, build communities and create real connections.",
      "From planning content to managing daily interactions, we take care of the details that keep your brand active, consistent and relevant.",
    ],
    deliverables: [
      "Social media strategy and planning",
      "Monthly content calendars",
      "Content creation and copywriting",
      "Social media post and story design",
      "Reels and short-form content",
      "Platform management and scheduling",
      "Community management and engagement",
      "Audience growth strategies",
      "Trend research and content direction",
      "Performance tracking and reporting",
    ],
    approach: [
      "We start by understanding your brand, audience, competitors and goals. Based on that, we develop a social media strategy that gives your content direction and your platforms a consistent identity.",
      "From creating engaging content to managing your online community, we focus on making your brand show up with purpose. We also keep an eye on trends, audience behaviour and performance to continuously improve what we do.",
      "The goal is simple: build a social presence that people don't just scroll past, but actually want to engage with.",
    ],
    icon: Smartphone,
  },
  {
    number: "02",
    title: "Branding & Designing",
    tagline: "Give your brand a look people recognise and a personality they remember.",
    description: [
      "Your brand is often the first conversation you have with a potential customer, before you even say a word. We make sure it says the right things.",
      "We create visual identities that reflect your brand's personality, communicate your values and make you stand out in a crowded market. From the bigger picture to the smallest design details, everything has a reason behind it.",
    ],
    deliverables: [
      "Brand identity development",
      "Logo design and brand marks",
      "Brand colour palettes and typography",
      "Brand guidelines and visual direction",
      "Social media post and story designs",
      "Marketing and promotional creatives",
      "Brochures, presentations and digital assets",
      "Packaging and other brand collateral",
    ],
    approach: [
      "We start by understanding your business, audience and the personality you want your brand to communicate. From there, we develop a visual direction that feels consistent, intentional and unmistakably yours.",
      "The goal isn't just to make things look pretty. It's to build an identity that people recognise, connect with and remember.",
    ],
    icon: Palette,
  },
  {
    number: "03",
    title: "Video Editing",
    tagline: "Less scrolling past. More stopping to watch.",
    description: [
      "Video is one of the most powerful ways to get people interested in your brand. But great footage alone doesn't guarantee great content. It's all about how you tell the story.",
      "We transform raw footage into engaging videos that hold attention, communicate your message and give people a reason to keep watching. Every cut, transition, sound and visual detail works together to make the final piece feel right.",
    ],
    deliverables: [
      "Instagram Reels and TikTok editing",
      "Short-form promotional videos",
      "Brand and product videos",
      "UGC and influencer video editing",
      "Subtitles, captions and motion graphics",
      "Transitions, sound design and effects",
      "Video resizing and platform optimisation",
      "Long-form video editing",
    ],
    approach: [
      "We focus on the story before the effects. We understand the purpose of each video, identify the strongest moments and edit around a clear direction.",
      "Whether it's a quick trend-led Reel, a product showcase or a brand introduction, we make sure your content has a point, a personality and a reason to be watched.",
    ],
    icon: Clapperboard,
  },
  {
    number: "04",
    title: "Paid Ads",
    tagline: "Creative campaigns. Smarter targeting. Real business goals.",
    description: [
      "Getting attention is great. Getting the right attention is even better.",
      "We create and manage paid advertising campaigns that connect your business with people who are more likely to be interested in what you offer. From campaign planning and audience research to creative development and performance optimisation, we focus on making every advertising decision count.",
    ],
    deliverables: [
      "Meta Ads (Facebook & Instagram)",
      "Google Ads campaigns",
      "Audience research and targeting",
      "Campaign strategy and planning",
      "Ad creative and copywriting",
      "Lead generation campaigns",
      "Retargeting and remarketing",
      "Campaign monitoring and optimisation",
      "Performance tracking and reporting",
    ],
    approach: [
      "We begin with your objectives. Whether you're looking to generate leads, increase sales, promote a service or build brand awareness, we create a campaign around what you actually want to achieve.",
      "We monitor performance, study what is working and make informed adjustments along the way. Because running ads isn't just about spending a budget. It's about understanding where that budget is going and what it's bringing back.",
    ],
    icon: Target,
  },
  {
    number: "05",
    title: "PR & Influencer Marketing",
    tagline: "The right people talking about your brand can change everything.",
    description: [
      "People trust people. And sometimes, the best way to introduce your brand to a new audience is through someone they already follow, listen to and connect with.",
      "We help brands build meaningful relationships with creators, influencers and relevant media opportunities. From finding the right voices to managing collaborations, we focus on partnerships that feel natural, relevant and aligned with your brand.",
    ],
    deliverables: [
      "Influencer and creator research",
      "Influencer identification and outreach",
      "Collaboration strategy",
      "Campaign planning and coordination",
      "UGC partnerships",
      "Brand gifting and product collaborations",
      "PR strategy and brand visibility",
      "Campaign coordination and performance tracking",
    ],
    approach: [
      "We don't believe in choosing influencers based on follower counts alone. We look at audience relevance, content style, engagement and how naturally a creator fits your brand.",
      "From the first outreach to the final campaign execution, we help create collaborations that go beyond a one-time mention and build genuine brand awareness.",
    ],
    icon: Users,
  },
  {
    number: "06",
    title: "Personal Branding",
    tagline: "Your name is a brand. Let's make it count.",
    description: [
      "Whether you're a founder, entrepreneur, industry expert or creative professional, your online presence shapes how people see you.",
      "We help individuals build a recognisable digital identity that reflects their expertise, personality and ambitions. From finding your voice to creating content that communicates your ideas, we turn your professional presence into something people can connect with.",
    ],
    deliverables: [
      "Personal brand strategy",
      "Brand positioning and messaging",
      "LinkedIn profile optimisation",
      "Personal brand visual identity",
      "Content strategy and planning",
      "LinkedIn and Instagram content creation",
      "Thought leadership content",
      "Personal brand storytelling",
      "Audience growth and engagement",
      "Content scheduling and management",
    ],
    approach: [
      "We start with what makes you different. Your experience, perspective, expertise and the things you want to be known for.",
      "Then we build a content and communication strategy around it. The aim is to help you show up consistently, communicate with confidence and establish a presence that feels authentic rather than overly polished or forced.",
      "Because personal branding isn't about pretending to be someone else. It's about making sure people recognise what you already bring to the table.",
    ],
    icon: UserRound,
  },
  {
    number: "07",
    title: "Email Marketing",
    tagline: "Your audience is already there. Let's give them a reason to stay connected.",
    description: [
      "Not every customer is ready to make a purchase the first time they discover your brand. That's where email marketing comes in.",
      "We help businesses turn their email lists into meaningful customer relationships through campaigns that inform, engage and encourage action. From the first welcome email to regular updates and promotional campaigns, we make every interaction feel intentional.",
    ],
    deliverables: [
      "Email marketing strategy",
      "Email campaign planning",
      "Newsletter design and copywriting",
      "Promotional and seasonal campaigns",
      "Welcome email sequences",
      "Automated email workflows",
      "Customer retention campaigns",
      "Audience segmentation",
      "Email template design",
      "Campaign performance tracking",
    ],
    approach: [
      "We look at your audience, business goals and the kind of communication your customers actually want to receive.",
      "Then we develop email campaigns with thoughtful messaging, engaging designs and clear calls to action. We also monitor important performance indicators to understand how subscribers interact with your emails and where improvements can be made.",
      "The idea is simple: make your emails worth opening and your brand worth coming back to.",
    ],
    icon: Mail,
  },
];

const HOW_WE_WORK = [
  {
    number: "01",
    title: "Understand",
    description: "We get to know your business, your goals, your audience and what you're looking to achieve.",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategise",
    description: "We put together a direction that makes sense for your brand, backed by research, creative thinking and a clear plan.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Create",
    description: "Our team gets to work, turning ideas and strategies into actual creative deliverables.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Refine",
    description: "We review, collaborate, take feedback and make sure everything is aligned with the direction we've agreed on.",
    icon: RefreshCw,
  },
  {
    number: "05",
    title: "Execute & Grow",
    description: "We bring the work to life, monitor its performance and look for ways to make things even better.",
    icon: Rocket,
  },
];

const WHY_AXOYL_METRICS = [
  { targetValue: 37, suffix: "+", label: "Brands retained", icon: Users },
  { targetValue: 6, label: "Countries served", icon: Target },
  { targetValue: 2, suffix: "M+", label: "Organic views generated", icon: Compass },
];

export default function ServicesPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (service?: string) => {
    setModalService(service);
    setIsQuoteModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202]">
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Hero */}
      <section className="pt-40 sm:pt-48 pb-20 sm:pb-24 bg-[#F4ECE3] border-b border-[#D7C3B1]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-widest text-[#520000] font-bold block mb-4">
            Services
          </span>
          <h1 className="text-4xl sm:text-6xl font-display font-bold text-[#140202] tracking-tight leading-[1.1]">
            Good ideas deserve great execution.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#5A4842] leading-relaxed">
            Your brand needs more than a good-looking feed or an occasional campaign. It needs
            the right strategy, creative direction and people who know how to bring it all
            together.
          </p>
          <p className="mt-4 text-base sm:text-lg text-[#5A4842] leading-relaxed">
            At Axoyl Digital, we combine creativity with purpose to help businesses build
            stronger identities, reach the right audiences and create meaningful connections.
            Whether you&apos;re starting from scratch or ready to take things to the next level,
            we bring the ideas, skills and execution to make it happen.
          </p>
        </div>
      </section>

      {/* Detailed service breakdowns */}
      <section className="bg-[#FAF6F0]">
        {SERVICES.map((service, idx) => {
          const Icon = service.icon;
          return (
            <div
              key={service.number}
              className={`border-b border-[#D7C3B1]/60 ${idx % 2 === 1 ? "bg-[#F4ECE3]" : "bg-[#FAF6F0]"}`}
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <div className="flex items-center gap-4 mb-5">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#520000] shrink-0">
                    <Icon className="w-5 h-5 text-[#FAF6F0]" />
                  </span>
                  <span className="text-xs font-bold tracking-widest text-[#520000]">
                    {service.number}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#140202] tracking-tight">
                  {service.title}
                </h2>
                <p className="mt-3 text-lg sm:text-xl font-serif italic text-[#520000] max-w-2xl">
                  {service.tagline}
                </p>

                <div className="mt-5 max-w-3xl space-y-4">
                  {service.description.map((para, i) => (
                    <p key={i} className="text-sm sm:text-base text-[#5A4842] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#140202] mb-4">
                      What we bring to the table
                    </h3>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#5A4842]">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#520000] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#140202] mb-4">
                      Our approach
                    </h3>
                    <div className="space-y-3">
                      {service.approach.map((para, i) => (
                        <p key={i} className="text-sm text-[#5A4842] leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* How we work */}
      <section className="py-24 bg-[#520000] text-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D7C3B1] block mb-2">
              How we work
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight">
              Good work doesn&apos;t happen by accident.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D7C3B1]">
              Every brand has a different story, audience and set of goals. That&apos;s why we
              don&apos;t believe in a one-size-fits-all approach.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_WE_WORK.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl bg-[#FAF6F0]/5 border border-[#FAF6F0]/10 p-6"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF6F0]/10 mb-5">
                    <Icon className="w-4 h-4 text-[#D7C3B1]" />
                  </span>
                  <span className="text-xs font-bold text-[#D7C3B1] block mb-1">{step.number}</span>
                  <h3 className="font-serif text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-xs text-[#D7C3B1] leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Axoyl */}
      <section className="py-24 bg-[#F4ECE3] border-b border-[#D7C3B1]/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#520000] block mb-2">
            Why Axoyl?
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#140202] tracking-tight">
            Small details. Big-picture thinking.
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base text-[#5A4842] leading-relaxed">
            We&apos;re a creative team that believes good marketing should have both personality
            and purpose.
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-base text-[#5A4842] leading-relaxed">
            With experience across different industries, audiences and markets, we bring a fresh
            perspective to every project. We care about the details, stay curious about
            what&apos;s changing and never stop looking for better ways to help brands grow.
          </p>

          <div className="mt-12 max-w-2xl mx-auto">
            <StatLedger metrics={WHY_AXOYL_METRICS} />
          </div>

          <p className="mt-10 text-sm text-[#5A4842]">
            Since 2019, we&apos;ve been helping brands find their voice, build their presence and
            connect with the people who matter.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#520000] block mb-2">
            Ready when you are.
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#140202] tracking-tight">
            Let&apos;s make something worth remembering.
          </h2>
          <p className="mt-5 text-base text-[#5A4842] leading-relaxed">
            You bring the vision. We&apos;ll bring the creativity, strategy and execution to help
            you take it further.
          </p>
          <p className="mt-2 text-base font-semibold text-[#140202]">
            Let&apos;s talk about your brand.
          </p>

          <button
            type="button"
            onClick={() => handleOpenQuote("Discovery Call")}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] hover:shadow-[0_4px_16px_rgba(82,0,0,0.25)] transition-all transform hover:-translate-y-0.5"
          >
            Book a Discovery Call
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <Footer />
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialService={modalService}
      />
    </main>
  );
}
