import PricingTable from "../../../components/marketing/PricingTable";

export default function Pricing() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Simple pricing</h1>
      <p className="mt-2 text-neutral-600">Start free. Upgrade anytime.</p>
      <div className="mt-8">
        <PricingTable />
      </div>
      <p className="mt-6 text-xs text-neutral-500">
        Note: Payments & invoices are disabled in the MVP. Plans will be enforced later.
      </p>
    </section>
  );
}
