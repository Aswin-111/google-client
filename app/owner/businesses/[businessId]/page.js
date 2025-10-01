"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiGet } from "../../../../lib/api";
import { getToken } from "../../../../lib/auth";

export default function BusinessDetailPage() {
    const params = useParams();
    const businessId = params?.businessId;
    const token = typeof window !== "undefined" ? getToken() : "";

    const [biz, setBiz] = useState(null);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    async function load() {
        setErr("");
        setLoading(true);
        try {
            // fetch businesses then pick current (no single get endpoint in backend)
            const all = await apiGet("/businesses", {
                headers: { Authorization: `Bearer ${token}` }
            });
            const current = (all || []).find((x) => x._id === businessId) || null;
            setBiz(current || null);

            // locations for this business
            const locs = await apiGet(`/businesses/${businessId}/locations`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setLocations(locs || []);
        } catch (e) {
            setErr("Failed to load business.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { load(); }, [businessId]);

    if (loading) return <p className="text-sm text-neutral-500">Loading…</p>;
    if (err) return <p className="text-sm text-red-600">{err}</p>;
    if (!biz) return <p className="text-sm text-neutral-600">Business not found.</p>;

    return (
        <div className="max-w-4xl">
            <header className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">{biz.name}</h1>
                    <p className="text-xs text-neutral-500">ID: {biz._id}</p>
                </div>
                <Link
                    href={`/owner/businesses/${biz._id}/locations/new`}
                    className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800"
                >
                    New Location
                </Link>
            </header>

            <section className="space-y-3">
                <h2 className="text-lg font-semibold">Locations</h2>
                {locations.length === 0 ? (
                    <div className="rounded-xl border bg-white p-6">
                        <p className="text-neutral-700">No locations yet.</p>
                    </div>
                ) : (
                    <ul className="grid gap-3">
                        {locations.map((loc) => (
                            <li key={loc._id} className="rounded-xl border bg-white p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold">{loc.name}</h3>
                                        <p className="text-xs text-neutral-500">
                                            Slug: <code>{loc.publicSlug}</code>
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link
                                            href={`/owner/locations/${loc._id}`}
                                            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50"
                                        >
                                            Overview
                                        </Link>
                                        <Link
                                            href={`/owner/locations/${loc._id}/branding`}
                                            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50"
                                        >
                                            Branding
                                        </Link>
                                        <Link
                                            href={`/owner/locations/${loc._id}/analytics`}
                                            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50"
                                        >
                                            Analytics
                                        </Link>
                                        <Link
                                            href={`/owner/locations/${loc._id}/feedback`}
                                            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-50"
                                        >
                                            Feedback
                                        </Link>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
