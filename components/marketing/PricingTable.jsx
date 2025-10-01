import Link from "next/link";

export default function PricingTable() {
  const plans = [
    {
      name: "Starter",
      price: "₹0",
      period: "7-day trial",
      bullets: ["1 business", "1 location", "Basic branding", "Email support"],
      cta: { href: "/auth/register", label: "Start free" },
      highlighted: false,
    },
    {
      name: "Growth",
      price: "₹999",
      period: "/month",
      bullets: ["3 businesses", "10 locations", "Branding + QR", "Analytics"],
      cta: { href: "/auth/register", label: "Choose Growth" },
      highlighted: true,
    },
    {
      name: "Scale",
      price: "₹2,999",
      period: "/month",
      bullets: ["Unlimited businesses", "Unlimited locations", "Priority support", "Advanced analytics"],
      cta: { href: "/auth/register", label: "Choose Scale" },
      highlighted: false,
    },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((p) => (
        <div key={p.name} className={`rounded-2xl border bg-white p-6 ${p.highlighted ? "ring-2 ring-neutral-900" : ""}`}>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <div className="text-2xl font-bold">{p.price}</div>
          </div>
          <div className="text-sm text-neutral-500">{p.period}</div>
          <ul className="mt-4 space-y-2 text-sm">
            {p.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-neutral-900" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <Link href={p.cta.href} className="mt-6 block rounded-xl bg-neutral-900 px-4 py-2.5 text-center text-white hover:bg-neutral-800">
            {p.cta.label}
          </Link>
        </div>
      ))}
    </div>
  );
}
