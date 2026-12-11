"use client";

import { useEffect, useState } from "react";
import type {
  Testimonial,
  TeamMember,
  ContactInfo,
  SocialLink,
  ClientLogo,
  ClientCaseStudy,
} from "@/lib/data";

function useLiveData<T>(url: string, fallback: T): T {
  const [data, setData] = useState<T>(fallback);

  useEffect(() => {
    let cancelled = false;
    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Request failed"))))
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        // keep the fallback data — the public site should never break
        // just because the live fetch failed.
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return data;
}

export function useTestimonials(fallback: Testimonial[]): Testimonial[] {
  return useLiveData("/api/testimonials", fallback);
}

export function useTeamMembers(fallback: TeamMember[]): TeamMember[] {
  return useLiveData("/api/team", fallback);
}

export function useContactInfo(fallback: ContactInfo): ContactInfo {
  return useLiveData("/api/contact", fallback);
}

export function useSocialLinks(fallback: SocialLink[]): SocialLink[] {
  return useLiveData("/api/social", fallback);
}

export function useClientLogos(fallback: ClientLogo[]): ClientLogo[] {
  return useLiveData("/api/client-logos", fallback);
}

export function useProjects(fallback: ClientCaseStudy[]): ClientCaseStudy[] {
  return useLiveData("/api/projects", fallback);
}
