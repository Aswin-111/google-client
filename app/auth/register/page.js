"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "../../../lib/api";
import { saveToken } from "../../../lib/auth";
import AuthCard from "../../../components/auth/AuthCard";
import { saveUser } from "../../../lib/auth";
export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const res = await apiPost("/auth/register", form);
      if (res?.token) {
        saveToken(res.token);
        if (res?.user) saveUser(res.user);
        router.push("/owner/dashboard");
      } else {
        setErr("Unexpected response. Try again.");
      }
    } catch (e) {
      setErr("Registration failed. " + (e?.message || ""));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start improving your Google reputation"
      footer={<span>Already have an account? <a href="/auth/login" className="text-black underline">Log in</a></span>}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Name</label>
          <input
            className="w-full rounded-lg border border-neutral-200 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter your name"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full rounded-lg border border-neutral-200 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Password</label>
          <input
            type="password"
            className="w-full rounded-lg border border-neutral-200 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Enter your password"
            required
            minLength={6}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white hover:bg-neutral-800 disabled:opacity-60"
        >
          {loading ? "Creating…" : "Create account"}
        </button>

        {err && <p className="text-sm text-red-600">{err}</p>}
      </form>
    </AuthCard>
  );
}
