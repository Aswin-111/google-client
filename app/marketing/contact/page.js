"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    // MVP: no backend for contact yet; simulate success
    setSent(true);
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-neutral-600">Have questions? Send us a note.</p>

      {sent ? (
        <div className="mt-6 rounded-2xl border bg-white p-6">
          <h3 className="text-lg font-semibold">Thanks!</h3>
          <p className="text-neutral-700">We’ll get back to you soon.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Message</label>
            <textarea
              rows={5}
              className="w-full rounded-lg border border-neutral-300 p-2.5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>
          <button className="rounded-xl bg-neutral-900 px-5 py-3 text-white hover:bg-neutral-800">
            Send
          </button>
        </form>
      )}
    </section>
  );
}
