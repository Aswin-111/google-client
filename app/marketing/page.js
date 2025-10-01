import HeroCTA from "../../components/marketing/HeroCTA";
import Link from "next/link";

export default function Landing() {
  return (
    <>
      <HeroCTA />
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Smart filtering", desc: "4–5★ go public to Google; 1–3★ becomes private feedback." },
            { title: "Brandable funnel", desc: "Your logo, colors, and tone—looks native to your business." },
            { title: "Actionable insights", desc: "Track visits, positives/negatives, and monthly 5★ growth." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-gradient-to-br from-yellow-50 to-white p-6 text-center">
          <h3 className="text-xl font-semibold">Ready to improve your Google reputation?</h3>
          <p className="mt-1 text-neutral-600">Start your free trial—no credit card required.</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Link href="/auth/register" className="rounded-xl bg-neutral-900 px-5 py-3 text-white hover:bg-neutral-800">Get started</Link>
            <Link href="/marketing/pricing" className="rounded-xl border px-5 py-3 hover:bg-neutral-50">View pricing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
