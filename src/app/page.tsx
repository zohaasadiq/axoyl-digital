"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NumbersStrip from "@/components/NumbersStrip";
import ClientLogosSection from "@/components/ClientLogosSection";
import HomeServicesSection from "@/components/HomeServicesSection";
import DriveMediaSection from "@/components/DriveMediaSection";
import RowTestimonialsSection from "@/components/RowTestimonialsSection";
import WhereWeWorkMapSection from "@/components/WhereWeWorkMapSection";
import FounderCallSection from "@/components/FounderCallSection";
import AuditCalloutSection from "@/components/AuditCalloutSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieBanner from "@/components/CookieBanner";
import QuoteModal from "@/components/QuoteModal";

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string | undefined>(undefined);
  const [modalMode, setModalMode] = useState<"quote" | "audit">("quote");

  const handleOpenQuote = (service?: string) => {
    setModalMode("quote");
    setModalService(service || "Social Media Management");
    setIsQuoteModalOpen(true);
  };

  const handleOpenAudit = () => {
    setModalMode("audit");
    setIsQuoteModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsQuoteModalOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202] selection:bg-[#520000] selection:text-white">
      {/* 00. Global Navigation: Home · Services · Portfolio · Case Studies · Our Story · Contact */}
      <Navbar onOpenQuote={handleOpenQuote} onOpenAudit={handleOpenAudit} />

      {/* HeroSection: Identity statement and work filmstrip */}
      <Hero />

      {/* Section 3: Stats ledger */}
      <NumbersStrip />

      {/* Section 4: Trusted by Brands */}
      <ClientLogosSection />

      {/* Section 5: Services (Social Media Management, Branding & Designing, Video Editing, Paid Ads, PR & Influencer Marketing, Personal Branding, Email Marketing) */}
      <HomeServicesSection onOpenQuote={handleOpenQuote} />

      {/* Section 6: Best pictures and videos from drive */}
      <DriveMediaSection />

      {/* Section 7: Testimonial total 6 in row form */}
      <RowTestimonialsSection />

      {/* Section 8: Map (Global Reach from Pakistan) */}
      <WhereWeWorkMapSection />

      {/* Founder direct booking call-out */}
      <FounderCallSection onOpenBooking={() => handleOpenQuote("Portfolio Consultation")} />

      {/* Free Social Media Audit Callout */}
      <AuditCalloutSection onOpenAudit={handleOpenAudit} />

      {/* Footer: Styled just like Roy's Digital Media */}
      <Footer />

      {/* Direct WhatsApp Contact Floating Button */}
      <FloatingWhatsApp />

      {/* Cookie Banner */}
      <CookieBanner />

      {/* Quote & Free Social Media Audit Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseModal}
        initialService={modalService}
        initialMode={modalMode}
      />
    </main>
  );
}
