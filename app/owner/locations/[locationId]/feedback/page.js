"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiGet } from "../../../../../lib/api";
import { getToken } from "../../../../../lib/auth";

export default function FeedbackInboxPage() {
    const { locationId } = useParams();
    const token = typeof window !== "undefined" ? getToken() : "";

    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [limit] = useState(10);
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(true);

    async function load(p = 1) {
        setErr("");
        setLoading(true);
        try {
            const qs = `?page=${p}&limit=${limit}`;
            const res = await apiGet(`/locations/${locationId}/feedback${qs}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setItems(res.items || []);
            setTotal(res.total || 0);
            setPage(res.page || p);
        } catch {
            setErr("Failed to load feedback.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { load(1); }, [locationId]);

    const pages = Math.max(1, Math.ceil(total / limit));

    return (
        <div className="max-w-4xl">
            <h1 className="mb-4 text-2xl font-bold">Private Feedback</h1>

            {err && <p className="mb-4 text-sm text-red-600">{err}</p>}

            {loading ? (
                <p className="text-sm text-neutral-500">Loading…</p>
            ) : items.length === 0 ? (
                <div className="rounded-xl border bg-white p-6">
                    <p className="text-neutral-700">No feedback yet.</p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {items.map((f) => (
                        <li key={f._id} className="rounded-xl border bg-white p-4">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="text-sm">
                                        <span className="rounded bg-neutral-900 px-2 py-0.5 text-white">{f.rating}★</span>
                                        <span className="ml-2 text-neutral-700">{f.message || "(no message)"}</span>
                                    </div>
                                    <div className="mt-1 text-xs text-neutral-500">
                                        {f.contactEmail ? `Email: ${f.contactEmail}` : null}
                                        {f.contactEmail && f.contactPhone ? " · " : ""}
                                        {f.contactPhone ? `Phone: ${f.contactPhone}` : null}
                                    </div>
                                </div>
                                <div className="text-xs text-neutral-500">
                                    {new Date(f.createdAt).toLocaleString()}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-neutral-600">
                    Page {page} of {pages} • {total} total
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => load(Math.max(1, page - 1))}
                        disabled={page <= 1}
                        className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50 disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <button
                        onClick={() => load(Math.min(pages, page + 1))}
                        disabled={page >= pages}
                        className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
