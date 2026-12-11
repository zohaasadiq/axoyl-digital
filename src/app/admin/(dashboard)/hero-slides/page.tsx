"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import type { HeroSlide } from "@/lib/data";
import ImageUploadField from "../ImageUploadField";

const EMPTY: Omit<HeroSlide, "id"> = { type: "image", url: "", caption: "" };
type EditState = Omit<HeroSlide, "id"> & { id: number | null };

const VIDEO_EXTENSIONS = /\.(mp4|mov|webm)$/i;

export default function AdminHeroSlidesPage() {
  const [items, setItems] = useState<HeroSlide[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<EditState | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setError("");
    const res = await fetch("/api/admin/hero-slides");
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to load hero slides.");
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

  function startEdit(item: HeroSlide) {
    setEditing({ ...item });
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    setError("");
    const isNew = editing.id === null;
    const url = isNew ? "/api/admin/hero-slides" : `/api/admin/hero-slides/${editing.id}`;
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
    if (!confirm("Delete this slide?")) return;
    const res = await fetch(`/api/admin/hero-slides/${id}`, { method: "DELETE" });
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
        <h1 className="font-display text-2xl font-bold text-[#140202]">Hero Carousel</h1>
        <button
          onClick={startNew}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
      <p className="text-sm text-[#5A4842] mb-5">
        These are the photos and videos that rotate through the stacked carousel on the homepage hero.
      </p>

      {error && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      {editing && (
        <div className="mb-6 p-5 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm max-w-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#140202]">{editing.id === null ? "New slide" : "Edit slide"}</h2>
            <button onClick={() => setEditing(null)} className="text-[#5A4842] hover:text-[#140202]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <ImageUploadField
              label="Photo or video"
              value={editing.url}
              accept="image/*,video/mp4,video/quicktime,video/webm"
              onChange={(url) =>
                setEditing({ ...editing, url, type: VIDEO_EXTENSIONS.test(url) ? "video" : "image" })
              }
              folder="hero-carousel"
            />
            <input
              placeholder="Caption (e.g. Hestia Harlow)"
              value={editing.caption}
              onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving || !editing.url || !editing.caption}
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
        <p className="text-sm text-[#5A4842]">No slides yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {items.map((item) => (
            <div key={item.id} className="group relative rounded-xl overflow-hidden border border-[#D7C3B1] aspect-square bg-[#F4ECE3]">
              {item.type === "video" ? (
                <video src={item.url} className="w-full h-full object-cover" muted />
              ) : (
                <Image src={item.url} alt={item.caption} fill className="object-cover" />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex flex-col items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100">
                <button
                  onClick={() => startEdit(item)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#140202] hover:bg-[#D7C3B1] transition-colors"
                  aria-label="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-red-600 hover:bg-red-50 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="absolute bottom-0 left-0 right-0 px-2 py-1 text-[10px] font-bold text-white bg-black/50 truncate">
                {item.caption}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
