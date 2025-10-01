"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "../../components/app-shell/AdminSidebar";
// import RequireAdmin from "../../lib/guards_admin.jsx";
import RequireAdmin from "../../lib/guards"

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  return (
    <RequireAdmin>
      <div className="min-h-screen bg-neutral-50">
        <div className="flex">
          <AdminSidebar
            items={[
              { href: "/admin/dashboard", label: "Overview" },
              { href: "/admin/businesses", label: "Businesses" },
              { href: "/admin/users", label: "Users" },
              // { href: "/admin/logs", label: "Logs" },
              // { href: "/admin/settings", label: "Settings" },
            ]}
            activePath={pathname}
          />
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
    </RequireAdmin>
  );
}
