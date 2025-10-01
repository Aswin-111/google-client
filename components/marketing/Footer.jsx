import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-600 md:flex-row">
        <p>© {new Date().getFullYear()} Review SaaS. All rights reserved.</p>
        <nav className="flex gap-6">
          <Link href="/marketing/legal/terms" className="hover:text-black">Terms</Link>
          <Link href="/marketing/legal/privacy" className="hover:text-black">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
