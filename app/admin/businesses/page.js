"use client";

import { useEffect, useState } from "react";
import { apiGet } from "../../../lib/api";
import { getToken } from "../../../lib/auth";

export default function AdminBusinesses() {
  const token = typeof window !== "undefined" ? getToken() : "";
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");

  async function load() {
    setErr("");
    try {
      const list = await apiGet("/admin/businesses", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(list || []);
    } catch {
      setErr("Failed to load businesses.");
    }
  }

  useEffect(() => { load(); }, []);

  async function toggleActive(b) {
    setBusy(b._id);
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7000";
      await fetch(`${base}/admin/businesses/${b._id}/active`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isActive: !b.isActive })
      });
      await load();
    } catch {
      setErr("Failed to update business.");
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="max-w-5xl">
      <h1 className="mb-4 text-2xl font-bold">All Businesses</h1>
      {err && <p className="mb-4 text-sm text-red-600">{err}</p>}

      <div className="rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="border-b bg-neutral-50">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Owner</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b._id} className="border-b last:border-0">
                <td className="px-4 py-2">{b.name}</td>
                <td className="px-4 py-2">
                  {b.owner?.name || "-"} <span className="text-neutral-500">({b.owner?.email})</span>
                </td>
                <td className="px-4 py-2">
                  {b.isActive !== false ? (
                    <span className="rounded bg-green-600 px-2 py-0.5 text-white">active</span>
                  ) : (
                    <span className="rounded bg-neutral-800 px-2 py-0.5 text-white">inactive</span>
                  )}
                </td>
                <td className="px-4 py-2 text-right">
                  <button
                    onClick={() => toggleActive(b)}
                    disabled={busy === b._id}
                    className="rounded-lg border px-3 py-1.5 hover:bg-neutral-50 disabled:opacity-50"
                  >
                    {b.isActive !== false ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className="px-4 py-6 text-center text-neutral-600" colSpan={4}>
                  No businesses yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
