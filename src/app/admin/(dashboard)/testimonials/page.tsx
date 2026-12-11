"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import type { Testimonial } from "@/lib/data";

const EMPTY: Testimonial = {
  id: "",
  quote: "",
  author: "",
  role: "",
  company: "",
  category: "",
  rating: 5,
  initials: "",
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    setError("");
    const res = await fetch("/api/admin/testimonials");
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to load testimonials.");
      setItems([]);
      return;
    }
    setItems(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setEditing({ ...EMPTY });
    setIsNew(true);
  }

  function startEdit(item: Testimonial) {
    setEditing({ ...item });
    setIsNew(false);
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    setError("");
    const url = isNew ? "/api/admin/testimonials" : `/api/admin/testimonials/${editing.id}`;
    const method = isNew ? "POST" : "PUT";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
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

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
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
        <h1 className="font-display text-2xl font-bold text-[#140202]">Testimonials</h1>
        <button
          onClick={startNew}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {error && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      {editing && (
        <div className="mb-6 p-5 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#140202]">{isNew ? "New testimonial" : "Edit testimonial"}</h2>
            <button onClick={() => setEditing(null)} className="text-[#5A4842] hover:text-[#140202]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {isNew && (
              <input
                placeholder="ID (unique, e.g. acme-co)"
                value={editing.id}
                onChange={(e) => setEditing({ ...editing, id: e.target.value })}
                className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
              />
            )}
            <input
              placeholder="Author"
              value={editing.author}
              onChange={(e) => setEditing({ ...editing, author: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Initials (e.g. AI)"
              value={editing.initials}
              onChange={(e) => setEditing({ ...editing, initials: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Role (e.g. CEO)"
              value={editing.role}
              onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Company"
              value={editing.company}
              onChange={(e) => setEditing({ ...editing, company: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Category (e.g. CEO Acme Co)"
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              type="number"
              min={1}
              max={5}
              placeholder="Rating (1-5)"
              value={editing.rating}
              onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <textarea
              placeholder="Quote"
              value={editing.quote}
              onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
              rows={4}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving || !editing.id || !editing.author || !editing.quote}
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
        <p className="text-sm text-[#5A4842]">No testimonials yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white border border-[#D7C3B1]"
            >
              <div className="min-w-0">
                <p className="font-bold text-[#140202]">
                  {item.author} <span className="font-normal text-[#5A4842]">— {item.role}, {item.company}</span>
                </p>
                <p className="text-sm text-[#5A4842] mt-1 line-clamp-2">{item.quote}</p>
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
