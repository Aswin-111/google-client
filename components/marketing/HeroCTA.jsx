import Link from "next/link";

export default function HeroCTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Boost your Google reviews—<span className="underline decoration-yellow-400">safely</span>
        </h1>
        <p className="mt-4 text-lg text-neutral-600">
          Route happy customers to Google. Capture unhappy ones privately. Simple, brandable, and effective.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/auth/register"
            className="rounded-xl bg-neutral-900 px-5 py-3 text-white hover:bg-neutral-800"
          >
            Start free trial
          </Link>
          <Link
            href="/marketing/features"
            className="rounded-xl border px-5 py-3 hover:bg-neutral-50"
          >
            See features
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-3">
        <KPI label="Avg. 5★ increase" value="+38%" />
        <KPI label="Setup time" value="< 10 min" />
        <KPI label="Supported" value="Multi-location" />
      </div>
    </section>
  );
}

function KPI({ label, value }) {
  return (
    <div className="rounded-xl border bg-white p-4 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="mt-1 text-sm text-neutral-600">{label}</div>
    </div>
  );
}
