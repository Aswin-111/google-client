"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearToken, clearUser, getUser } from "../../lib/auth";
import { useEffect, useState } from "react";

export default function Sidebar({ items = [], activePath = "" }) {
  const router = useRouter();
  const [user, setUser] = useState({});

  useEffect(() => {
    setUser(getUser() || {});
  }, []);

  function logout() {
    clearToken();
    clearUser();
    router.replace("/auth/login");
  }

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col justify-between border-r bg-white p-4">
      <div>
        <div className="mb-6">
          <Link href="/owner/dashboard" className="block">
            <span className="text-lg font-bold">Review SaaS</span>
            <span className="block text-xs text-neutral-500">Owner Console</span>
          </Link>
        </div>

        <nav className="space-y-1">
          {items.map((it) => {
            const active = activePath?.startsWith(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  active ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"
                }`}
              >
                {it.label}
              </Link>
            );
          })}
          {/* Settings link */}
          <Link
            href="/owner/settings"
            className={`block rounded-lg px-3 py-2 text-sm ${
              activePath?.startsWith("/owner/settings")
                ? "bg-neutral-900 text-white"
                : "hover:bg-neutral-100"
            }`}
          >
            Settings
          </Link>
        </nav>
      </div>

      <div className="space-y-2">
        <div className="rounded-lg border p-3">
          <div className="text-sm font-medium">{user?.name || "Account"}</div>
          <div className="text-xs text-neutral-500 truncate">{user?.email || ""}</div>
        </div>
        <button
          onClick={logout}
          className="w-full rounded-lg border px-3 py-2 text-sm hover:bg-neutral-50"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
