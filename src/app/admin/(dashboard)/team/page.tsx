"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Save, Star } from "lucide-react";
import type { TeamMember } from "@/lib/data";
import ImageUploadField from "../ImageUploadField";

const EMPTY: Omit<TeamMember, "id"> = {
  name: "",
  role: "",
  tag: "",
  image: "",
  bioIntro: "",
  bioBody: "",
  isFounder: false,
};

type EditState = (Omit<TeamMember, "id"> & { id: number | null });

export default function AdminTeamPage() {
  const [items, setItems] = useState<TeamMember[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<EditState | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setError("");
    const res = await fetch("/api/admin/team");
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Failed to load team members.");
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

  function startEdit(item: TeamMember) {
    setEditing({ ...item });
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    setError("");
    const isNew = editing.id === null;
    const url = isNew ? "/api/admin/team" : `/api/admin/team/${editing.id}`;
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
    if (!confirm("Delete this team member?")) return;
    const res = await fetch(`/api/admin/team/${id}`, { method: "DELETE" });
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
        <h1 className="font-display text-2xl font-bold text-[#140202]">Team</h1>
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
            <h2 className="font-bold text-[#140202]">
              {editing.id === null ? "New team member" : "Edit team member"}
            </h2>
            <button onClick={() => setEditing(null)} className="text-[#5A4842] hover:text-[#140202]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              placeholder="Name"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Role (e.g. Design Team Lead)"
              value={editing.role}
              onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <input
              placeholder="Tag (e.g. Design & Identity)"
              value={editing.tag}
              onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000]"
            />
            <div className="sm:col-span-2">
              <ImageUploadField
                label="Photo"
                value={editing.image}
                onChange={(url) => setEditing({ ...editing, image: url })}
                folder="team"
              />
            </div>
            <textarea
              placeholder="Short bio line"
              value={editing.bioIntro}
              onChange={(e) => setEditing({ ...editing, bioIntro: e.target.value })}
              rows={2}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />
            <textarea
              placeholder="Full bio"
              value={editing.bioBody}
              onChange={(e) => setEditing({ ...editing, bioBody: e.target.value })}
              rows={4}
              className="px-3 py-2.5 rounded-lg border border-[#D7C3B1] text-sm focus:outline-none focus:border-[#520000] sm:col-span-2"
            />
            <label className="flex items-center gap-2 text-sm text-[#5A4842] sm:col-span-2">
              <input
                type="checkbox"
                checked={editing.isFounder}
                onChange={(e) => setEditing({ ...editing, isFounder: e.target.checked })}
              />
              This is the founder (shown in the prominent spotlight card)
            </label>
          </div>
          <button
            onClick={handleSave}
            disabled={saving || !editing.name || !editing.role}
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
        <p className="text-sm text-[#5A4842]">No team members yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white border border-[#D7C3B1]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#D7C3B1] shrink-0 bg-[#F4ECE3]">
                  {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[#140202] flex items-center gap-1.5">
                    {item.name}
                    {item.isFounder && <Star className="w-3.5 h-3.5 fill-[#520000] text-[#520000]" />}
                  </p>
                  <p className="text-sm text-[#5A4842]">{item.role}</p>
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
