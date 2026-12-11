"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Save, Plus as PlusSmall, Minus } from "lucide-react";
import type { ClientCaseStudy } from "@/lib/data";
import ImageUploadField from "../ImageUploadField";
import MultiImageUploadField from "../MultiImageUploadField";

const EMPTY: ClientCaseStudy = {
  id: "",
  name: "",
  service: "",
  tagline: "",
  description: "",
  images: [],
  video: "",
  stat: "",
  category: "",
  location: "",
  deliverables: [],
  metrics: [{ label: "", val: "" }],
  clientQuote: "",
};

export default function AdminProjectsPage() {
  const [items, setItems] = useState<ClientCaseStudy[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<ClientCaseStudy | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deliverablesText, setDeliverablesText] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    setError("");
    const res = await fetch("/api/admin/projects");
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to load projects.");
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
    setDeliverablesText("");
    setIsNew(true);
  }

  function startEdit(item: ClientCaseStudy) {
    setEditing({ ...item });
    setDeliverablesText(item.deliverables.join("\n"));
    setIsNew(false);
  }

  function updateMetric(idx: number, field: "label" | "val", value: string) {
    if (!editing) return;
    const metrics = [...editing.metrics];
    metrics[idx] = { ...metrics[idx], [field]: value };
    setEditing({ ...editing, metrics });
  }

  function addMetric() {
    if (!editing) return;
    setEditing({ ...editing, metrics: [...editing.metrics, { label: "", val: "" }] });
  }

  function removeMetric(idx: number) {
    if (!editing) return;
    setEditing({ ...editing, metrics: editing.metrics.filter((_, i) => i !== idx) });
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    setError("");
    const payload: ClientCaseStudy = {
      ...editing,
      deliverables: deliverablesText.split("\n").map((d) => d.trim()).filter(Boolean),
      metrics: editing.metrics.filter((m) => m.label && m.val),
      video: editing.video || undefined,
      clientQuote: editing.clientQuote || undefined,
    };
    const url = isNew ? "/api/admin/projects" : `/api/admin/projects/${editing.id}`;
    const method = isNew ? "POST" : "PUT";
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

  async function handleDelete(id: string) {
    if (!confirm("Delete this project? Its detail page will stop working.")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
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
        <h1 className="font-display text-2xl font-bold text-[#140202]">Projects</h1>
        <button
          onClick={startNew}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#520000] hover:bg-[#380000] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
      <p className="text-sm text-[#5A4842] mb-5">
        Each project appears on the Portfolio page and gets its own detail page automatically at /portfolio/&lt;id&gt;.
      </p>

      {error && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      {editing && (
        <div className="mb-6 p-5 rounded-2xl bg-white border border-[#D7C3B1] shadow-sm max-w-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#140202]">{isNew ? "New project" : "Edit project"}</h2>
            <button onClick={() => setEditing(null)} className="text-[#5A4842] hover:text-[#140202]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {isNew && (
              <div className="sm:col-span-2">
                <input
                  placeholder="URL slug (e.g. my-brand) — used in /portfolio/my-brand"
                  value={editing.id}
                  onChange={(e) =>
                    setEditing({ ...editing, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })
                  }
                  className="w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
                />
              </div>
            )}
            <input
              placeholder="Project / brand name"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Service (e.g. Social Media Management)"
              value={editing.service}
              onChange={(e) => setEditing({ ...editing, service: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Tagline"
              value={editing.tagline}
              onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />
            <textarea
              placeholder="Description"
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              rows={4}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />
            <input
              placeholder="Stat headline (e.g. Full Seasonal Calendar)"
              value={editing.stat}
              onChange={(e) => setEditing({ ...editing, stat: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Category (e.g. Events & Hospitality)"
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Location (e.g. United States)"
              value={editing.location}
              onChange={(e) => setEditing({ ...editing, location: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />

            <div className="sm:col-span-2">
              <MultiImageUploadField
                label="Photos"
                values={editing.images}
                onChange={(images) => setEditing({ ...editing, images })}
                folder={`projects/${editing.id || "new"}`}
              />
            </div>

            <div className="sm:col-span-2">
              <ImageUploadField
                label="Video (optional)"
                value={editing.video || ""}
                accept="video/mp4,video/quicktime,video/webm"
                onChange={(url) => setEditing({ ...editing, video: url })}
                folder={`projects/${editing.id || "new"}`}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842] block mb-1.5">
                Deliverables (one per line)
              </label>
              <textarea
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                rows={4}
                placeholder={"Seasonal Campaign Planning\nTablescape Art Direction"}
                className="w-full px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#5A4842] block mb-1.5">
                Metrics
              </label>
              <div className="space-y-2">
                {editing.metrics.map((m, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      placeholder="Label (e.g. MARKET)"
                      value={m.label}
                      onChange={(e) => updateMetric(idx, "label", e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
                    />
                    <input
                      placeholder="Value (e.g. United States)"
                      value={m.val}
                      onChange={(e) => updateMetric(idx, "val", e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
                    />
                    <button
                      type="button"
                      onClick={() => removeMetric(idx)}
                      className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#D7C3B1] hover:bg-red-50 hover:text-red-600 transition-colors shrink-0"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addMetric}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#520000] hover:text-[#380000]"
                >
                  <PlusSmall className="w-3.5 h-3.5" />
                  Add metric
                </button>
              </div>
            </div>

            <textarea
              placeholder="Client quote (optional)"
              value={editing.clientQuote || ""}
              onChange={(e) => setEditing({ ...editing, clientQuote: e.target.value })}
              rows={3}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving || !editing.id || !editing.name || editing.images.length === 0}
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
        <p className="text-sm text-[#5A4842]">No projects yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white border border-[#D7C3B1]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#D7C3B1] bg-[#F4ECE3] shrink-0">
                  {item.images[0] && <Image src={item.images[0]} alt={item.name} fill className="object-cover" />}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[#140202] truncate">{item.name}</p>
                  <p className="text-sm text-[#5A4842] truncate">/portfolio/{item.id}</p>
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
