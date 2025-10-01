"use client";
export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body className="grid min-h-screen place-items-center p-8">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <p className="text-neutral-600 mt-2">{String(error?.message || "Unknown error")}</p>
          <button onClick={() => reset()} className="mt-4 rounded-lg bg-black px-4 py-2 text-white">
            Try again
          </button>
        </div>
      </body>
    </html> 
  );
}
