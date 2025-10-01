"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiGet, apiPost } from "../../../lib/api";
import { getToken } from "../../../lib/auth";

export default function BusinessesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [name, setName] = useState("");
  const token = typeof window !== "undefined" ? getToken() : "";

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const data = await apiGet("/businesses", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(data || []);
    } catch (e) {
      setErr("Failed to load businesses.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function createBiz(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await apiPost("/businesses", { name: name.trim() }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setName("");
      await load();
    } catch (e) {
      setErr("Could not create business.");
    }
  }

  return (
    <div className="max-w-4xl">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Businesses</h1>
        <p className="text-neutral-600">Create and manage your businesses.</p>
      </header>

      <form onSubmit={createBiz} className="mb-6 flex gap-2">
        <input
          className="flex-1 rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
          placeholder="Business name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800">
          Add
        </button>
      </form>

      {err && <p className="mb-4 text-sm text-red-600">{err}</p>}

      {loading ? (
        <p className="text-sm text-neutral-500">Loading…</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border bg-white p-6">
          <p className="text-neutral-700">No businesses yet. Create one above.</p>
        </div>
      ) : (
        <ul className="grid gap-3">
          {items.map((b) => (
            <li key={b._id} className="rounded-xl border bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{b.name}</h3>
                  <p className="text-xs text-neutral-500">ID: {b._id}</p>
                </div>
                <Link
                  href={`/owner/businesses/${b._id}`}
                  className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50"
                >
                  Open
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
