"use client";

import React, { useState, useEffect } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieBanner from "@/components/CookieBanner";
import QuoteModal from "@/components/QuoteModal";
import AuditCalloutSection from "@/components/AuditCalloutSection";
import { CLIENT_CASE_STUDIES, type ClientCaseStudy } from "@/lib/data";

type GalleryItem = { type: "image" | "video"; src: string };

function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm px-4 py-10 animate-fade-in"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#520000] hover:border-[#520000] transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative w-full max-w-3xl max-h-[85vh] aspect-video rounded-2xl overflow-hidden border border-[#D7C3B1]/30 bg-[#0A0101] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === "video" ? (
          <video
            src={item.src}
            autoPlay
            loop
            controls
            playsInline
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <Image src={item.src} alt="" fill sizes="800px" className="object-contain" />
        )}
      </div>
    </div>
  );
}

export default function CaseStudyPage() {
  const params = useParams<{ slug: string }>();
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [projects, setProjects] = useState<ClientCaseStudy[]>(CLIENT_CASE_STUDIES);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: ClientCaseStudy[]) => {
        if (!cancelled) setProjects(data);
      })
      .catch(() => {
        // keep the fallback list
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const index = projects.findIndex((s) => s.id === params.slug);

  if (loaded && index === -1) {
    notFound();
  }

  if (!loaded && index === -1) {
    return null;
  }

  const study = projects[index];
  const nextStudy = projects[(index + 1) % projects.length];

  // Use a different image than the portfolio listing's cover photo (images[0])
  // so the detail page doesn't repeat the same shot as its own hero.
  const heroImage = study.images.length > 1 ? study.images[1] : study.images[0];
  const galleryItems: GalleryItem[] = [
    ...(study.video ? [{ type: "video" as const, src: study.video }] : []),
    ...study.images.filter((src) => src !== heroImage).map((src) => ({ type: "image" as const, src })),
  ].slice(0, 6);

  const handleOpenQuote = () => {
    setIsQuoteModalOpen(true);
  };

  const handleOpenAudit = () => {
    setIsQuoteModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#140202] selection:bg-[#520000] selection:text-white">
      <Navbar onOpenQuote={handleOpenQuote} onOpenAudit={handleOpenAudit} />

      {/* Full-bleed hero image */}
      <div className="relative w-full h-[42vh] sm:h-[56vh] bg-[#140202]">
        <Image
          src={heroImage}
          alt={study.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Title, category & description */}
      <section className="pt-12 sm:pt-16 pb-4">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#140202] tracking-tight">
            {study.name}
          </h1>
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#520000]">
            {study.service}
          </p>
          <p className="mt-6 text-sm sm:text-base text-[#5A4842] leading-relaxed">
            {study.description}
          </p>
        </div>
      </section>

      {/* Image/video gallery grid */}
      {galleryItems.length > 0 && (
        <section className="pb-16 sm:pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {galleryItems.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative aspect-square rounded-xl overflow-hidden border border-[#D7C3B1] bg-[#140202]"
                >
                  {item.type === "video" ? (
                    <>
                      <video src={item.src} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                        <Play className="w-6 h-6 text-white fill-white" />
                      </div>
                    </>
                  ) : (
                    <Image
                      src={item.src}
                      alt={`${study.name} visual`}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prev/next project navigation */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between border-t border-[#D7C3B1]/60 pt-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#140202] hover:text-[#520000] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all projects</span>
          </Link>
          <Link
            href={`/portfolio/${nextStudy.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#140202] hover:text-[#520000] transition-colors"
          >
            <span>View &quot;{nextStudy.name}&quot;</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <AuditCalloutSection onOpenAudit={handleOpenAudit} />

      <Footer />
      <FloatingWhatsApp />
      <CookieBanner />

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialService={study.service}
      />

      {lightboxItem && <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />}
    </main>
  );
}
