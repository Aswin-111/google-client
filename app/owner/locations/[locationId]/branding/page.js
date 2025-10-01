"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiGet } from "../../../../../lib/api";
import { apiPost } from "../../../../../lib/api"; // reuse for PATCH too
import { getToken } from "../../../../../lib/auth";

export default function BrandingPage() {
  const { locationId } = useParams();
  const token = typeof window !== "undefined" ? getToken() : "";

  const [loc, setLoc] = useState(null);
  const [form, setForm] = useState({
    name: "",
    address: "",
    googleReviewUrl: "",
    branding: {
      logoUrl: "",
      themeColor: "#111827",
      greeting: "",
      thankYouText: ""
    }
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const data = await apiGet(`/locations/${locationId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLoc(data);
      setForm({
        name: data.name || "",
        address: data.address || "",
        googleReviewUrl: data.googleReviewUrl || "",
        branding: {
          logoUrl: data.branding?.logoUrl || "",
          themeColor: data.branding?.themeColor || "#111827",
          greeting: data.branding?.greeting || "How would you rate your experience?",
          thankYouText: data.branding?.thankYouText || "Thank you for your feedback!"
        }
      });
    } catch {
      setErr("Failed to load branding.");
    }
  }

  useEffect(() => { load(); }, [locationId]);

  async function save() {
    setErr("");
    setSaving(true);
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7000"}/locations/${locationId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      alert("Saved");
    } catch {
      setErr("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  if (!loc) return <p className="text-sm text-neutral-500">Loading…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Branding</h1>

      <div className="space-y-5">
        <div>
          <label className="mb-1 block text-sm font-medium">Location name</label>
          <input
            className="w-full rounded-lg border border-neutral-300 p-2.5"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Google Review URL</label>
          <input
            type="url"
            className="w-full rounded-lg border border-neutral-300 p-2.5"
            value={form.googleReviewUrl}
            onChange={(e) => setForm({ ...form, googleReviewUrl: e.target.value })}
          />
        </div>

        <fieldset className="rounded-xl border p-4">
          <legend className="px-1 text-sm font-medium">Branding</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Logo URL</label>
              <input
                type="url"
                className="w-full rounded-lg border border-neutral-300 p-2.5"
                value={form.branding.logoUrl}
                onChange={(e) =>
                  setForm({ ...form, branding: { ...form.branding, logoUrl: e.target.value } })
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Theme color</label>
              <input
                type="color"
                className="h-10 w-16 cursor-pointer rounded-lg border border-neutral-300"
                value={form.branding.themeColor}
                onChange={(e) =>
                  setForm({ ...form, branding: { ...form.branding, themeColor: e.target.value } })
                }
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium">Greeting</label>
            <input
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={form.branding.greeting}
              onChange={(e) =>
                setForm({ ...form, branding: { ...form.branding, greeting: e.target.value } })
              }
            />
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium">Thank-you text</label>
            <input
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={form.branding.thankYouText}
              onChange={(e) =>
                setForm({
                  ...form,
                  branding: { ...form.branding, thankYouText: e.target.value }
                })
              }
            />
          </div>
        </fieldset>

        {err && <p className="text-sm text-red-600">{err}</p>}

        <div className="flex gap-2">
          <button onClick={() => history.back()} className="rounded-lg border px-4 py-2 hover:bg-neutral-50">
            Back
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
