"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { apiGet } from "../../../../lib/api";
import { getToken } from "../../../../lib/auth";

export default function LocationOverviewPage() {
  const { locationId } = useParams();
  const router = useRouter();
  const token = typeof window !== "undefined" ? getToken() : "";

  const [loc, setLoc] = useState(null);
  const [stats, setStats] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const [locRes, statsRes] = await Promise.all([
        apiGet(`/locations/${locationId}`, { headers: { Authorization: `Bearer ${token}` } }),
        apiGet(`/locations/${locationId}/stats`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      setLoc(locRes || null);
      setStats(statsRes || null);
    } catch (e) {
      setErr("Failed to load location.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [locationId]);

  if (loading) return <p className="text-sm text-neutral-500">Loading…</p>;
  if (err) return <p className="text-sm text-red-600">{err}</p>;
  if (!loc) return <p className="text-sm text-neutral-600">Location not found.</p>;

  const s = stats?.counters || { visits: 0, positives: 0, negatives: 0 };

  return (
    <div className="max-w-4xl space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{loc.name}</h1>
          <p className="text-xs text-neutral-500">Slug: <code>{loc.publicSlug}</code></p>
        </div>
        <div className="flex gap-2">
          <Link href={`/owner/locations/${loc._id}/branding`} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50">Branding</Link>
          <Link href={`/owner/locations/${loc._id}/analytics`} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50">Analytics</Link>
          <Link href={`/owner/locations/${loc._id}/feedback`} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50">Feedback</Link>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Visits" value={s.visits} />
        <StatCard label="Positive (4–5★)" value={s.positives} />
        <StatCard label="Private feedback (1–3★)" value={s.negatives} />
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h2 className="text-lg font-semibold">Public funnel URL</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Share with customers to collect ratings and feedback.
        </p>
        <div className="mt-3 flex items-center gap-2">
          <code className="rounded-lg border bg-neutral-50 px-2 py-1 text-sm">
            /p/{loc.publicSlug}
          </code>
          <button
            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50"
            onClick={() => {
              const full = `${window.location.origin}/p/${loc.publicSlug}`;
              navigator.clipboard?.writeText(full);
              alert("Copied!");
            }}
          >
            Copy link
          </button>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-sm text-neutral-500">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
    </div>
  );
}
