import Link from "next/link";

import { AdminDashboard } from "@/components/admin-dashboard";

const routes = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/room-types", label: "Room types" },
  { href: "/admin/availability", label: "Availability" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminRouteShell({ title, description }: { title: string; description: string }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="panel h-fit">
          <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Hotel admin</div>
          <h1 className="mt-3 font-serif text-4xl">{title}</h1>
          <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{description}</p>
          <nav className="mt-8 grid gap-2">
            {routes.map((route) => (
              <Link key={route.href} href={route.href} className="button-secondary justify-start">
                {route.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div>
          <AdminDashboard />
        </div>
      </div>
    </div>
  );
}
