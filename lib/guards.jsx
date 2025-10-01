"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "./auth";

/**
 * Wrap any owner/admin page with <RequireAuth>{...}</RequireAuth>
 * Redirects to /auth/login if no token.
 */
export default function RequireAuth({ children }) {
  const router = useRouter();

  useEffect(() => {
    const t = getToken();
    if (!t) router.replace("/auth/login");
  }, [router]);

  return children;
}
