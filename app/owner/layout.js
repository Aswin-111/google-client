"use client";

import { usePathname } from "next/navigation";
import Sidebar from "../../components/app-shell/Sidebar";
import RequireAuth from "../../lib/guards.jsx";

export default function OwnerLayout({ children }) {
    const pathname = usePathname();

    return (
        <RequireAuth>
            <div className="min-h-screen bg-neutral-50">
                <div className="flex">
                    <Sidebar
                        items={[
                            { href: "/owner/dashboard", label: "Overview" },
                            { href: "/owner/businesses", label: "Businesses" },
                        ]}
                        activePath={pathname}
                    />
                    <main className="flex-1 p-6">{children}</main>
                </div>
            </div>
        </RequireAuth>
    );
}
