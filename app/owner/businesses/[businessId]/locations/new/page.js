"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiPost } from "../../../../../../lib/api"
import { getToken } from "../../../../../../lib/auth";

export default function NewLocationPage() {
    const { businessId } = useParams();
    const router = useRouter();
    const token = typeof window !== "undefined" ? getToken() : "";

    const [form, setForm] = useState({
        name: "",
        address: "",
        googleReviewUrl: "",
        slug: "",
        branding: {
            logoUrl: "",
            themeColor: "#111827",
            greeting: "How would you rate your experience?",
            thankYouText: "Thank you for your feedback!"
        }
    });
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");

    async function onSubmit(e) {
        e.preventDefault();
        setErr("");
        setLoading(true);
        try {
            const body = {
                name: form.name,
                address: form.address || undefined,
                googleReviewUrl: form.googleReviewUrl,
                slug: form.slug || undefined,
                branding: {
                    logoUrl: form.branding.logoUrl || undefined,
                    themeColor: form.branding.themeColor || undefined,
                    greeting: form.branding.greeting || undefined,
                    thankYouText: form.branding.thankYouText || undefined
                }
            };
            await apiPost(`/businesses/${businessId}/locations`, body, {
                headers: { Authorization: `Bearer ${token}` }
            });
            router.push(`/owner/businesses/${businessId}`);
        } catch (e) {
            setErr("Failed to create location.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-2xl">
            <h1 className="mb-6 text-2xl font-bold">New Location</h1>

            <form onSubmit={onSubmit} className="space-y-5">
                <div>
                    <label className="mb-1 block text-sm font-medium">Location name</label>
                    <input
                        className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Address (optional)</label>
                    <input
                        className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Google Review URL</label>
                    <input
                        type="url"
                        className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                        placeholder="https://g.page/r/XXXX/review"
                        value={form.googleReviewUrl}
                        onChange={(e) => setForm({ ...form, googleReviewUrl: e.target.value })}
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Custom slug (optional)</label>
                    <input
                        className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                        placeholder="yourbiz-main"
                        value={form.slug}
                        onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    />
                    <p className="mt-1 text-xs text-neutral-500">
                        The public URL will be <code>/p/&lt;slug&gt;</code>.
                    </p>
                </div>

                <fieldset className="rounded-xl border p-4">
                    <legend className="px-1 text-sm font-medium">Branding</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-sm font-medium">Logo URL</label>
                            <input
                                type="url"
                                className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                                value={form.branding.logoUrl}
                                onChange={(e) =>
                                    setForm({ ...form, branding: { ...form.branding, logoUrl: e.target.value } })
                                }
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium">Theme color</label>
                            <input
                                type="color"
                                className="h-10 w-16 cursor-pointer rounded-lg border border-neutral-300"
                                value={form.branding.themeColor}
                                onChange={(e) =>
                                    setForm({ ...form, branding: { ...form.branding, themeColor: e.target.value } })
                                }
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="mb-1 block text-sm font-medium">Greeting</label>
                        <input
                            className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                            value={form.branding.greeting}
                            onChange={(e) =>
                                setForm({ ...form, branding: { ...form.branding, greeting: e.target.value } })
                            }
                        />
                    </div>

                    <div className="mt-4">
                        <label className="mb-1 block text-sm font-medium">Thank-you text</label>
                        <input
                            className="w-full rounded-lg border border-neutral-300 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
                            value={form.branding.thankYouText}
                            onChange={(e) =>
                                setForm({ ...form, branding: { ...form.branding, thankYouText: e.target.value } })
                            }
                        />
                    </div>
                </fieldset>

                {err && <p className="text-sm text-red-600">{err}</p>}

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => history.back()}
                        className="rounded-lg border px-4 py-2 hover:bg-neutral-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800 disabled:opacity-60"
                    >
                        {loading ? "Creating…" : "Create location"}
                    </button>
                </div>
            </form>
        </div>
    );
}
