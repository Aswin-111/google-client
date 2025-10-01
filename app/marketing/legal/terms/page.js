export default function Terms() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <p className="mt-4 text-sm text-neutral-700">
        This MVP is provided “as is”. Do not submit sensitive data. By using this site you agree that
        filtering only routes high ratings to Google and keeps low ratings as private feedback within your dashboard.
        You are responsible for complying with Google’s policies and local regulations regarding reviews and privacy.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Use of Service</h2>
      <ul className="mt-2 list-disc pl-6 text-sm text-neutral-700">
        <li>Do not abuse or attempt to bypass limits.</li>
        <li>You must have the right to use your brand assets.</li>
        <li>We may suspend accounts for abuse or misuse.</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Liability</h2>
      <p className="mt-2 text-sm text-neutral-700">
        No warranties; no liability for damages arising from use of this MVP.
      </p>
    </section>
  );
}
