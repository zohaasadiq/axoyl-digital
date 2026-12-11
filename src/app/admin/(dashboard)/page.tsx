import Link from "next/link";
import { MessageSquareQuote, Users, Phone, Share2, Inbox, Images, Building2, Briefcase, ArrowUpRight } from "lucide-react";

const SECTIONS = [
  { href: "/admin/leads", label: "Leads", description: "Quote requests submitted from the site", icon: Inbox },
  { href: "/admin/projects", label: "Projects", description: "Add a project — its detail page is created automatically", icon: Briefcase },
  { href: "/admin/testimonials", label: "Testimonials", description: "Add, edit or remove client testimonials", icon: MessageSquareQuote },
  { href: "/admin/team", label: "Team", description: "Manage team member profiles", icon: Users },
  { href: "/admin/hero-slides", label: "Hero Carousel", description: "Photos/videos in the homepage hero stack", icon: Images },
  { href: "/admin/client-logos", label: "Client Logos", description: "Logos in the \"Brands that trust us\" carousel", icon: Building2 },
  { href: "/admin/contact", label: "Contact Info", description: "Phone, email, WhatsApp and address", icon: Phone },
  { href: "/admin/social", label: "Social Links", description: "Instagram, LinkedIn and more", icon: Share2 },
];

export default function AdminHomePage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-[#140202] mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <Link
              key={section.href}
              href={section.href}
              className="group flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#D7C3B1] hover:border-[#520000] hover:shadow-md transition-all"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#520000]/10 text-[#520000] shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <div className="flex-1">
                <p className="font-bold text-[#140202] flex items-center gap-1.5">
                  {section.label}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
                <p className="text-sm text-[#5A4842]">{section.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
