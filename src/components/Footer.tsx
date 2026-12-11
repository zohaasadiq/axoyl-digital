"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Link2 } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/Icons";
import { CONTACT_INFO_FALLBACK, SOCIAL_LINKS_FALLBACK } from "@/lib/data";
import { useContactInfo, useSocialLinks } from "@/lib/hooks/useSiteContent";

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "instagram") return <InstagramIcon className="w-4 h-4" />;
  if (platform === "linkedin") return <LinkedInIcon className="w-4 h-4" />;
  return <Link2 className="w-4 h-4" />;
}

export default function Footer() {
  const contact = useContactInfo(CONTACT_INFO_FALLBACK);
  const socialLinks = useSocialLinks(SOCIAL_LINKS_FALLBACK);

  return (
    <footer className="bg-[#520000] text-[#FAF6F0] pt-16 pb-10 border-t border-[#D7C3B1]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b border-[#FAF6F0]/10">
          <div className="max-w-sm">
            <Link href="/" className="inline-block mb-5">
              <div className="relative h-11 w-44">
                <Image
                  src="/brand/logo-tight-beige.png"
                  alt="Axoyl Digital"
                  fill
                  sizes="176px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-[#FAF6F0]/80 font-normal leading-relaxed">
              Axoyl Digital is a full-service creative &amp; social media agency. We turn attention into long-term customer relationships.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-col items-start gap-2.5 text-xs text-[#FAF6F0]/80">
              <a href={`tel:${contact.phone}`} className="flex items-center gap-2 hover:text-white transition-colors font-medium">
                <Phone className="w-4 h-4 text-[#D7C3B1]" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white transition-colors font-medium">
                <Mail className="w-4 h-4 text-[#D7C3B1]" />
                {contact.email}
              </a>
              <span className="flex items-center gap-2 text-[#FAF6F0]/60">
                <MapPin className="w-4 h-4 text-[#D7C3B1]" />
                {contact.address}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-[#D7C3B1]/20 flex items-center justify-center text-[#D7C3B1] hover:text-white hover:bg-[#520000] transition-all"
                  aria-label={link.platform}
                >
                  <SocialIcon platform={link.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/60">
          <div>
            © 2026 Axoyl Digital. Registered Company. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-cookie-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/privacy-cookie-policy#cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Worldwide Packages
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
