export default function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-4 text-sm text-neutral-700">
        We collect only the data needed to run the service: your account info and the feedback your customers submit.
        In the MVP, no third-party analytics or ads are used. Do not submit sensitive personal data in feedback forms.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Data we store</h2>
      <ul className="mt-2 list-disc pl-6 text-sm text-neutral-700">
        <li>Account: name, email, password hash.</li>
        <li>Business/location settings and branding.</li>
        <li>Public funnel events and private feedback messages.</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Contact</h2>
      <p className="mt-2 text-sm text-neutral-700">Questions? Reach us via the Contact page.</p>
    </section>
  );
}
