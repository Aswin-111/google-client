"use client";

import { useEffect, useState } from "react";
import { getUser, getToken, saveUser } from "../../../lib/auth";

export default function OwnerSettings() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [msg, setMsg] = useState("");
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const token = typeof window !== "undefined" ? getToken() : "";

  useEffect(() => {
    const u = getUser() || {};
    setUser({ name: u.name || "", email: u.email || "" });
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setMsg("");
    // MVP: no backend endpoint yet; just update local cached user name
    const u = getUser() || {};
    const updated = { ...u, name: user.name };
    saveUser(updated);
    setMsg("Saved profile (local). Hook to backend later.");
  }

  async function changePassword(e) {
    e.preventDefault();
    setMsg("");
    if (!pwd.next || pwd.next.length < 6) {
      setMsg("Password must be at least 6 characters.");
      return;
    }
    if (pwd.next !== pwd.confirm) {
      setMsg("New password and confirm do not match.");
      return;
    }
    // Try calling a (future) backend: POST /auth/change-password
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7000";
      const res = await fetch(`${base}/auth/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ currentPassword: pwd.current, newPassword: pwd.next })
      });
      if (res.ok) {
        setMsg("Password changed.");
        setPwd({ current: "", next: "", confirm: "" });
      } else {
        // if endpoint not implemented, show a friendly note
        setMsg("Change password not available in backend yet (MVP).");
      }
    } catch {
      setMsg("Could not change password.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-neutral-600">Manage your profile and password.</p>
      </header>

      <section className="rounded-xl border bg-white p-6">
        <h2 className="text-lg font-semibold">Profile</h2>
        <form onSubmit={saveProfile} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              className="w-full cursor-not-allowed rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 text-neutral-500"
              value={user.email}
              disabled
              readOnly
            />
            <p className="mt-1 text-xs text-neutral-500">Email changes not supported in MVP.</p>
          </div>
          <button className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800">
            Save changes
          </button>
        </form>
      </section>

      <section className="rounded-xl border bg-white p-6">
        <h2 className="text-lg font-semibold">Change password</h2>
        <form onSubmit={changePassword} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Current password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={pwd.current}
              onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">New password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={pwd.next}
              onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Confirm new password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={pwd.confirm}
              onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <button className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800">
              Update password
            </button>
          </div>
        </form>
        <p className="mt-3 text-xs text-neutral-500">
          If your backend doesn’t have <code>/auth/change-password</code> yet, this will simply show a friendly message.
        </p>
      </section>

      {msg && <p className="text-sm text-emerald-700">{msg}</p>}
    </div>
  );
}
