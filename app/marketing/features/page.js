export default function Features() {
  const rows = [
    {
      title: "Rating filter",
      points: ["1–3★ → Private feedback form", "4–5★ → Redirect to Google Reviews", "Counts & funnel stats"],
    },
    {
      title: "Branding",
      points: ["Logo & theme color", "Custom greeting & thank-you", "Public slug preview"],
    },
    {
      title: "Analytics",
      points: ["Visits, positives/negatives", "Monthly positive events", "Per-location breakdown"],
    },
    {
      title: "Multi-location",
      points: ["Multiple businesses & locations", "Unique slugs per location", "Easy QR/link sharing"],
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Features</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {rows.map((r) => (
          <div key={r.title} className="rounded-2xl border bg-white p-6">
            <h3 className="text-lg font-semibold">{r.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              {r.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-neutral-900" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
