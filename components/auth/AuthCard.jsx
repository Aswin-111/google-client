export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <main className="grid min-h-screen place-items-center bg-neutral-50 px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-neutral-600">{subtitle}</p>}
        <div className="mt-6 space-y-4">{children}</div>
        {footer && <div className="mt-6 text-center text-sm text-neutral-600">{footer}</div>}
      </div>
    </main>
  );
}
