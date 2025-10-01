"use client";

import { useEffect, useState } from "react";
import { apiGet } from "../../../lib/api";
import { getToken } from "../../../lib/auth";

export default function AdminDashboard() {
    const token = typeof window !== "undefined" ? getToken() : "";
    const [biz, setBiz] = useState([]);
    const [err, setErr] = useState("");

    useEffect(() => {
        (async () => {
            try {
                const items = await apiGet("/admin/businesses", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setBiz(items || []);
            } catch {
                setErr("Failed to load overview.");
            }
        })();
    }, []);

    const total = biz.length;
    const active = biz.filter((b) => b.isActive !== false).length;
    const inactive = total - active;

    return (
        <div className="max-w-4xl space-y-6">
            <h1 className="text-2xl font-bold">Admin Overview</h1>
            {err && <p className="text-sm text-red-600">{err}</p>}
            <section className="grid gap-3 sm:grid-cols-3">
                <Card label="Total businesses" value={total} />
                <Card label="Active" value={active} />
                <Card label="Inactive" value={inactive} />
            </section>
        </div>
    );
}

function Card({ label, value }) {
    return (
        <div className="rounded-xl border bg-white p-4">
            <div className="text-sm text-neutral-500">{label}</div>
            <div className="mt-1 text-2xl font-bold">{value}</div>
        </div>
    );
}
