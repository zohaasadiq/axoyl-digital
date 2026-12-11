"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Download,
  Trash2,
  MessageCircle,
  Mail,
  RefreshCw,
  Inbox,
} from "lucide-react";

interface Lead {
  id: string;
  timestamp: string;
  type: string;
  brandName: string;
  handle: string;
  contact: string;
  objective: string;
  industry: string;
  message?: string;
  status: string;
  routedTo: string[];
}

export default function LeadsDashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "new" | "contacted">("all");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.leads)) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error("Failed to load leads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    const res = await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const handleStatusChange = async (lead: Lead, nextStatus: string) => {
    const res = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: lead.id, status: nextStatus }),
    });
    const data = await res.json();
    if (data.success) {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: nextStatus } : l)));
    }
  };

  const exportCSV = () => {
    if (leads.length === 0) return;
    const headers = ["ID", "Timestamp", "Type", "Brand Name", "Handle", "Contact", "Objective", "Industry", "Status"];
    const rows = leads.map((l) => [
      l.id,
      new Date(l.timestamp).toLocaleString(),
      l.type,
      `"${l.brandName || ""}"`,
      `"${l.handle || ""}"`,
      `"${l.contact || ""}"`,
      `"${l.objective || ""}"`,
      `"${l.industry || ""}"`,
      l.status,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `axoyl_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredLeads = leads.filter((l) => {
    const q = search.toLowerCase();
    const matchesSearch =
      (l.brandName || "").toLowerCase().includes(q) ||
      (l.handle || "").toLowerCase().includes(q) ||
      (l.contact || "").toLowerCase().includes(q) ||
      (l.industry || "").toLowerCase().includes(q) ||
      (l.objective || "").toLowerCase().includes(q);
    const matchesFilter =
      filterType === "all" ? true : filterType === "contacted" ? l.status === "contacted" : l.status !== "contacted";
    return matchesSearch && matchesFilter;
  });

  const pendingCount = leads.filter((l) => l.status !== "contacted").length;
  const contactedCount = leads.filter((l) => l.status === "contacted").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-[#140202]">Leads</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchLeads}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[#D7C3B1] hover:bg-[#F4ECE3] transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Search + status filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#5A4842] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D7C3B1] text-sm bg-white focus:outline-none focus:border-[#520000]"
          />
        </div>
        <div className="flex items-center gap-2">
          {([
            { key: "all", label: `All (${leads.length})` },
            { key: "new", label: `Pending (${pendingCount})` },
            { key: "contacted", label: `Contacted (${contactedCount})` },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterType(tab.key)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                filterType === tab.key
                  ? "bg-[#520000] text-white"
                  : "bg-white text-[#5A4842] border border-[#D7C3B1] hover:border-[#520000]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leads list */}
      {filteredLeads.length === 0 ? (
        <div className="p-10 text-center rounded-xl bg-white border border-[#D7C3B1]">
          <Inbox className="w-8 h-8 text-[#D7C3B1] mx-auto mb-2" />
          <p className="text-sm text-[#5A4842]">
            {search ? "No leads match your search." : "No leads yet — they'll show up here once submitted."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {filteredLeads.map((lead) => {
            const isContacted = lead.status === "contacted";
            const cleanPhone = (lead.contact || "").replace(/[^0-9]/g, "");
            const isEmail = lead.contact?.includes("@");
            const formattedDate = new Date(lead.timestamp).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });
            const waText = encodeURIComponent(
              `Hi ${lead.brandName || "there"}, this is Esha from Axoyl Digital regarding your Social Media Audit request!`
            );

            return (
              <div
                key={lead.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-xl bg-white border border-[#D7C3B1]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-[#140202]">{lead.brandName || "Untitled"}</span>
                    {lead.handle && lead.handle !== "N/A" && (
                      <span className="text-xs text-[#520000]">{lead.handle}</span>
                    )}
                  </div>
                  <p className="text-sm text-[#5A4842] mt-0.5">
                    {lead.contact} · {lead.objective} · {lead.industry} · {formattedDate}
                  </p>
                  {lead.message && (
                    <p className="text-sm text-[#5A4842] italic mt-1 line-clamp-1">&ldquo;{lead.message}&rdquo;</p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {cleanPhone && (
                    <a
                      href={`https://wa.me/${cleanPhone}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                      title="WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {isEmail && (
                    <a
                      href={`mailto:${lead.contact}?subject=Your%20Axoyl%20Digital%20Social%20Media%20Audit`}
                      className="w-8 h-8 flex items-center justify-center rounded-full border border-[#D7C3B1] hover:bg-[#F4ECE3] transition-colors"
                      title="Email"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead, e.target.value)}
                    className={`px-3 py-2 rounded-full text-xs font-bold uppercase tracking-wider border focus:outline-none cursor-pointer ${
                      isContacted
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                        : "bg-amber-50 text-amber-800 border-amber-300"
                    }`}
                    title="Status"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                  </select>
                  <button
                    onClick={() => handleDelete(lead.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-full border border-[#D7C3B1] hover:bg-red-50 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-[#5A4842] mt-6">
        Raw data is also available at{" "}
        <Link href="/api/leads" target="_blank" className="underline font-bold text-[#520000]">
          /api/leads
        </Link>
        .
      </p>
    </div>
  );
}
