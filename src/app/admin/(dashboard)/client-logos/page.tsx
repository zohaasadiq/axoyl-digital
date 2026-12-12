"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import type { ClientLogo } from "@/lib/data";
import ImageUploadField from "../ImageUploadField";

const EMPTY: Omit<ClientLogo, "id"> = { name: "", sector: "", logoUrl: "" };
type EditState = Omit<ClientLogo, "id"> & { id: number | null };

export default function AdminClientLogosPage() {
  const [items, setItems] = useState<ClientLogo[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<EditState | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setError("");
    const res = await fetch("/api/admin/client-logos");
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to load client logos.");
      setItems([]);
      return;
    }
    setItems(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setEditing({ ...EMPTY, id: null });
  }

  function startEdit(item: ClientLogo) {
    setEditing({ ...item });
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    setError("");
    const isNew = editing.id === null;
    const url = isNew ? "/api/admin/client-logos" : `/api/admin/client-logos/${editing.id}`;
    const method = isNew ? "POST" : "PUT";
    const { id: _id, ...payload } = editing;
    void _id;
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to save.");
      return;
    }
    setEditing(null);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this logo?")) return;
    const res = await fetch(`/api/admin/client-logos/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to delete.");
      return;
    }
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-[#140202]">Client Logos</h1>
        <button
          onClick={startNew}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
      <p className="text-sm text-[#5A4842] mb-5">
        These appear in the "Brands that trust us" scrolling logo carousel.
      </p>

      {error && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      {editing && (
        <div className="mb-6 p-5 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm max-w-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#140202]">{editing.id === null ? "New logo" : "Edit logo"}</h2>
            <button onClick={() => setEditing(null)} className="text-[#5A4842] hover:text-[#140202]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <ImageUploadField
              label="Logo"
              value={editing.logoUrl}
              onChange={(url) => setEditing({ ...editing, logoUrl: url })}
              folder="clients"
            />
            <input
              placeholder="Brand name (e.g. Hestia Harlow)"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Sector (e.g. Luxury Catering (USA))"
              value={editing.sector}
              onChange={(e) => setEditing({ ...editing, sector: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving || !editing.name || !editing.logoUrl}
            className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      )}

      {items === null ? (
        <p className="text-sm text-[#5A4842]">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-[#5A4842]">No client logos yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white border border-[#D7C3B1]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#D7C3B1] bg-[#F4ECE3] shrink-0">
                  {item.logoUrl && <Image src={item.logoUrl} alt={item.name} fill className="object-contain p-1" />}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[#140202] truncate">{item.name}</p>
                  <p className="text-sm text-[#5A4842] truncate">{item.sector}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => startEdit(item)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-[#D7C3B1] hover:bg-[#F4ECE3] transition-colors"
                  aria-label="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-[#D7C3B1] hover:bg-red-50 hover:text-red-600 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
