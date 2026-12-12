"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MessageSquareQuote, Users, Phone, Share2, Inbox, Images, Building2, Briefcase, LogOut } from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/hero-slides", label: "Hero Carousel", icon: Images },
  { href: "/admin/client-logos", label: "Client Logos", icon: Building2 },
  { href: "/admin/contact", label: "Contact Info", icon: Phone },
  { href: "/admin/social", label: "Social Links", icon: Share2 },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <nav className="w-full sm:w-56 shrink-0 sm:sticky sm:top-0 sm:h-screen sm:self-start sm:flex sm:flex-col sm:overflow-y-auto border-b sm:border-b-0 sm:border-r border-[#D7C3B1] bg-white">
      <div className="p-5">
        <p className="font-display font-bold text-[#140202]">Axoyl Admin</p>
      </div>
      <ul className="flex sm:flex-col overflow-x-auto sm:overflow-visible">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <li key={item.href} className="shrink-0 sm:shrink">
              <Link
                href={item.href}
                className={`flex items-center gap-2.5 px-5 py-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#520000] text-white"
                    : "text-[#5A4842] hover:bg-[#F4ECE3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="p-5 mt-auto hidden sm:block">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5A4842] hover:text-[#520000] transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Log out
        </button>
      </div>
    </nav>
  );
}
