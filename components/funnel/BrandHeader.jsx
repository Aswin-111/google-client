export default function BrandHeader({ logoUrl, greeting, theme }) {
  return (
    <header className="pt-10 text-center">
      {logoUrl ? (
        <img
          src={logoUrl}
          alt="Logo"
          className="mx-auto h-12 w-auto rounded-md object-contain"
        />
      ) : (
        <div
          className="mx-auto h-12 w-12 rounded-xl"
          style={{ background: theme }}
          aria-hidden
        />
      )}
      <h1 className="mt-4 text-2xl font-bold tracking-tight">
        {greeting || "How would you rate your experience?"}
      </h1>
    </header>
  );
}
