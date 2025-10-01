"use client";

import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../../../lib/api";
import BrandHeader from "../../../components/funnel/BrandHeader";
import StarRating from "../../../components/funnel/StarRating";
import FeedbackForm from "../../../components/funnel/FeedbackForm";

export default function FunnelPage({ params }) {
  const slug = params?.slug;
  const [loading, setLoading] = useState(true);
  const [cfg, setCfg] = useState(null);
  const [rating, setRating] = useState(0);
  const [stage, setStage] = useState("rate"); // rate | feedback | done
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState({ email: "", phone: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiGet(`/p/${encodeURIComponent(slug)}`);
        if (mounted) setCfg(data);
      } catch {
        setError("This page is unavailable.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [slug]);

  async function submitRating(r) {
    setError("");
    setRating(r);
    try {
      const res = await apiPost(`/p/${encodeURIComponent(slug)}/rate`, { rating: r });
      if (res.action === "redirect" && res.url) {
        window.location.href = res.url;
      } else if (res.action === "collect") {
        setMessage("");
        setStage("feedback");
      } else {
        setError("Unexpected response.");
      }
    } catch {
      setError("Could not submit rating. Try again.");
    }
  }

  async function submitFeedback() {
    setError("");
    try {
      const res = await apiPost(`/p/${encodeURIComponent(slug)}/rate`, {
        rating,
        message,
        contactEmail: contact.email || undefined,
        contactPhone: contact.phone || undefined
      });
      if (res.action === "collect") setStage("done");
      else if (res.action === "redirect" && res.url) window.location.href = res.url;
      else setStage("done");
    } catch {
      setError("Could not submit feedback. Try again.");
    }
  }

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <div className="animate-pulse text-sm text-neutral-500">Loading…</div>
      </div>
    );
  }

  if (error || !cfg) {
    return (
      <div className="grid min-h-screen place-items-center p-6">
        <div className="max-w-sm text-center">
          <h1 className="text-xl font-semibold mb-2">Oops</h1>
          <p className="text-neutral-600">{error || "Something went wrong."}</p>
        </div>
      </div>
    );
  }

  const brand = cfg.branding || {};
  const theme = brand.themeColor || "#111827";

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-md p-5">
        <BrandHeader logoUrl={brand.logoUrl} greeting={brand.greeting} theme={theme} />
        {stage === "rate" && (
          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-center text-base text-neutral-700 mb-4">
              {cfg.ask || "How would you rate your experience?"}
            </p>
            <StarRating onSelect={submitRating} />
            <p className="mt-3 text-center text-xs text-neutral-500">Tap a star to continue</p>
          </div>
        )}

        {stage === "feedback" && (
          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-2">We’re sorry. Tell us how we can improve.</h2>
            <FeedbackForm
              message={message}
              setMessage={setMessage}
              contact={contact}
              setContact={setContact}
              onSubmit={submitFeedback}
              submitLabel="Send Feedback"
            />
          </div>
        )}

        {stage === "done" && (
          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-2">Thank you!</h2>
            <p className="text-neutral-700">
              {brand.thankYouText || "We appreciate your feedback and will work to improve."}
            </p>
          </div>
        )}

        {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
