"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet } from "../../../lib/api";
import { getToken } from "../../../lib/auth";

export default function AdminUsers() {
    const token = typeof window !== "undefined" ? getToken() : "";
    const [biz, setBiz] = useState([]);
    const [err, setErr] = useState("");
    const [busy, setBusy] = useState("");

    async function load() {
        setErr("");
        try {
            const list = await apiGet("/admin/businesses", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBiz(list || []);
        } catch {
            setErr("Failed to load users.");
        }
    }

    useEffect(() => { load(); }, []);

    const users = useMemo(() => {
        const map = new Map();
        for (const b of biz) {
            if (b.owner?._id && !map.has(b.owner._id)) {
                map.set(b.owner._id, b.owner);
            }
        }
        return Array.from(map.values());
    }, [biz]);

    async function setStatus(user, status) {
        setBusy(user._id);
        try {
            const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7000";
            await fetch(`${base}/admin/users/${user._id}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            await load();
        } catch {
            setErr("Failed to update user.");
        } finally {
            setBusy("");
        }
    }

    return (
        <div className="max-w-5xl">
            <h1 className="mb-4 text-2xl font-bold">Users</h1>
            {err && <p className="mb-4 text-sm text-red-600">{err}</p>}

            <div className="rounded-xl border bg-white">
                <table className="w-full text-sm">
                    <thead className="border-b bg-neutral-50">
                        <tr>
                            <th className="px-4 py-2 text-left">Name</th>
                            <th className="px-4 py-2 text-left">Email</th>
                            <th className="px-4 py-2 text-left">Role</th>
                            <th className="px-4 py-2 text-left">Status</th>
                            <th className="px-4 py-2 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u._id} className="border-b last:border-0">
                                <td className="px-4 py-2">{u.name || "-"}</td>
                                <td className="px-4 py-2">{u.email}</td>
                                <td className="px-4 py-2">{u.role}</td>
                                <td className="px-4 py-2">
                                    {u.status === "suspended" ? (
                                        <span className="rounded bg-neutral-800 px-2 py-0.5 text-white">suspended</span>
                                    ) : (
                                        <span className="rounded bg-green-600 px-2 py-0.5 text-white">active</span>
                                    )}
                                </td>
                                <td className="px-4 py-2 text-right">
                                    {u.status === "suspended" ? (
                                        <button
                                            onClick={() => setStatus(u, "active")}
                                            disabled={busy === u._id}
                                            className="rounded-lg border px-3 py-1.5 hover:bg-neutral-50 disabled:opacity-50"
                                        >
                                            Reactivate
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => setStatus(u, "suspended")}
                                            disabled={busy === u._id}
                                            className="rounded-lg border px-3 py-1.5 hover:bg-neutral-50 disabled:opacity-50"
                                        >
                                            Suspend
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {users.length === 0 && (
                            <tr>
                                <td className="px-4 py-6 text-center text-neutral-600" colSpan={5}>
                                    No users yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
