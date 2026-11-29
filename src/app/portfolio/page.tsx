"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieBanner from "@/components/CookieBanner";
import QuoteModal from "@/components/QuoteModal";
import MediaGallery, { MediaGalleryItem } from "@/components/MediaGallery";
import {
  Sparkles,
  Mail,
  CheckCircle2,
  X,
  Send,
} from "lucide-react";
import { CLIENT_CASE_STUDIES } from "@/lib/data";

const PORTFOLIO_VISUALS: MediaGalleryItem[] = CLIENT_CASE_STUDIES.flatMap((study) => {
  const items: MediaGalleryItem[] = [];
  if (study.video) {
    items.push({
      type: "video",
      src: study.video,
      title: `${study.name} Reel`,
      subtitle: study.tagline,
      brand: study.name,
    });
  }
  study.images.forEach((src, idx) => {
    items.push({
      type: "image",
      src,
      title: `${study.name} Visual ${idx + 1}`,
      subtitle: study.tagline,
      brand: study.name,
    });
  });
  return items;
});

export default function PortfolioPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteService, setQuoteService] = useState("Social Media Management");

  // Private portfolio form modal
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [portfolioForm, setPortfolioForm] = useState({ name: "", email: "", brand: "" });
  const [portfolioSent, setPortfolioSent] = useState(false);

  const handlePortfolioSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (portfolioForm.email) {
      setPortfolioSent(true);
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "case_study_dm_request",
          ...portfolioForm,
        }),
      }).catch((err) => console.error(err));
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202] selection:bg-[#520000] selection:text-white">
      <Navbar
        onOpenQuote={() => {
          setQuoteService("Portfolio Consultation");
          setIsQuoteModalOpen(true);
        }}
      />

      {/* Main Work Gallery Section */}
      <section className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.05] tracking-tight text-[#140202]">
              Our Work<span className="text-[#520000]">.</span>
            </h1>
          </div>

          {/* Media Gallery: thumbnail list + main viewer */}
          <MediaGallery items={PORTFOLIO_VISUALS} className="mb-12" />

          {/* Lead Magnet Box: Full Confidential Portfolio by Email */}
          <div className="mt-20 rounded-3xl bg-[#520000] text-white p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D7C3B1] block mb-3">
                Confidential Case Studies
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-4">
                Want the full data and numbers of our clients?
              </h3>
              <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
                Add your email to receive our detailed confidential portfolio with before/after reach breakdowns, ROAS figures, and full client reels.
              </p>
              <button
                onClick={() => setIsPortfolioModalOpen(true)}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#520000] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#FAF6F0] transition-all shadow-lg"
              >
                <Mail className="w-4 h-4" />
                <span>Request Private Portfolio</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Cookie Banner */}
      <CookieBanner />

      {/* Inquiry Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialService={quoteService}
        initialMode="quote"
      />

      {/* Private Portfolio Request Modal */}
      {isPortfolioModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsPortfolioModalOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-[#D7C3B1]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsPortfolioModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#FAF6F0] text-[#140202]"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {!portfolioSent ? (
              <form onSubmit={handlePortfolioSubmit} className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#520000]/20 text-[#520000] text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3 h-3 text-[#520000]" />
                    <span>Confidential Access</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#140202]">
                    Request Private Portfolio
                  </h3>
                  <p className="text-xs text-[#5A4842] mt-1">
                    Receive full results, client analytics reports, and detailed ad ROI figures.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#140202] uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Frank / Sarah"
                    value={portfolioForm.name}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, name: e.target.value })}
                    className="w-full bg-[#FAF6F0] border border-[#D7C3B1] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#140202] focus:outline-none focus:border-[#520000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#140202] uppercase tracking-wider mb-1.5">
                    Brand / Company
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Deco Construction, Clinic, Travel Brand"
                    value={portfolioForm.brand}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, brand: e.target.value })}
                    className="w-full bg-[#FAF6F0] border border-[#D7C3B1] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#140202] focus:outline-none focus:border-[#520000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#140202] uppercase tracking-wider mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@yourcompany.com"
                    value={portfolioForm.email}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, email: e.target.value })}
                    className="w-full bg-[#FAF6F0] border border-[#D7C3B1] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#140202] focus:outline-none focus:border-[#520000]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#520000] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#380000] transition-all flex items-center justify-center gap-2 shadow-md mt-4"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Full Confidential Portfolio</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-[#140202] mb-2">
                  Request Received!
                </h3>
                <p className="text-xs sm:text-sm text-[#5A4842] leading-relaxed mb-6">
                  Thank you, {portfolioForm.name}. Our full confidential portfolio with client data and analytics will be emailed to {portfolioForm.email} shortly.
                </p>
                <button
                  onClick={() => {
                    setIsPortfolioModalOpen(false);
                    setPortfolioSent(false);
                    setPortfolioForm({ name: "", email: "", brand: "" });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#520000] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
