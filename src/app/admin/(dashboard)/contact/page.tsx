"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import type { ContactInfo } from "@/lib/data";

const EMPTY: ContactInfo = {
  phone: "",
  whatsappNumber: "",
  email: "",
  founderEmail: "",
  address: "",
};

export default function AdminContactPage() {
  const [info, setInfo] = useState<ContactInfo>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/contact")
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => setInfo(data))
      .catch(async (res) => {
        const body = await res.json?.().catch(() => ({}));
        setError(body?.error || "Failed to load contact info.");
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    const res = await fetch("/api/admin/contact", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(info),
    });
    setSaving(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to save.");
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (loading) return <p className="text-sm text-[#5A4842]">Loading...</p>;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-[#140202] mb-6">Contact Info</h1>

      {error && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      <form onSubmit={handleSave} className="max-w-lg p-5 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm">
        <div className="grid grid-cols-1 gap-3">
          <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842]">
            Phone
            <input
              value={info.phone}
              onChange={(e) => setInfo({ ...info, phone: e.target.value })}
              className="mt-1 w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm font-normal normal-case tracking-normal focus:outline-none focus:border-[#520000]"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842]">
            WhatsApp number (digits only, with country code)
            <input
              value={info.whatsappNumber}
              onChange={(e) => setInfo({ ...info, whatsappNumber: e.target.value })}
              className="mt-1 w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm font-normal normal-case tracking-normal focus:outline-none focus:border-[#520000]"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842]">
            Email
            <input
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
              className="mt-1 w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm font-normal normal-case tracking-normal focus:outline-none focus:border-[#520000]"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842]">
            Founder email
            <input
              value={info.founderEmail}
              onChange={(e) => setInfo({ ...info, founderEmail: e.target.value })}
              className="mt-1 w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm font-normal normal-case tracking-normal focus:outline-none focus:border-[#520000]"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842]">
            Address
            <input
              value={info.address}
              onChange={(e) => setInfo({ ...info, address: e.target.value })}
              className="mt-1 w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm font-normal normal-case tracking-normal focus:outline-none focus:border-[#520000]"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save"}
        </button>
        {saved && <span className="ml-3 text-sm text-green-700">Saved.</span>}
      </form>
    </div>
  );
}
