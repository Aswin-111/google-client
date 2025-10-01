"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { apiGet } from "../../../../../lib/api";
import { getToken } from "../../../../../lib/auth";

export default function AnalyticsPage() {
  const { locationId } = useParams();
  const token = typeof window !== "undefined" ? getToken() : "";

  const [stats, setStats] = useState(null);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const s = await apiGet(`/locations/${locationId}/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(s);
    } catch {
      setErr("Failed to load analytics.");
    }
  }

  useEffect(() => { load(); }, [locationId]);

  const monthly = useMemo(() => {
    return (stats?.monthlyPositive || []).map((x) => ({
      label: `${x.year}-${String(x.month).padStart(2, "0")}`,
      count: x.count
    }));
  }, [stats]);

  const counters = stats?.counters || { visits: 0, positives: 0, negatives: 0 };

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold">Analytics</h1>

      {err && <p className="text-sm text-red-600">{err}</p>}

      <section className="grid gap-3 sm:grid-cols-3">
        <Stat label="Visits" value={counters.visits} />
        <Stat label="Positive (4–5★)" value={counters.positives} />
        <Stat label="Private feedback (1–3★)" value={counters.negatives} />
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h2 className="text-lg font-semibold">Monthly positive events</h2>
        {monthly.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">No data yet.</p>
        ) : (
          <div className="mt-4 grid gap-2">
            {monthly.map((m) => (
              <div key={m.label} className="flex items-center gap-3">
                <div className="w-28 text-sm text-neutral-600">{m.label}</div>
                <div className="h-3 flex-1 rounded bg-neutral-100">
                  <div
                    className="h-3 rounded bg-neutral-900"
                    style={{ width: `${Math.min(100, m.count * 8)}%` }}
                    title={`${m.count}`}
                  />
                </div>
                <div className="w-10 text-right text-sm">{m.count}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-sm text-neutral-500">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
    </div>
  );
}
