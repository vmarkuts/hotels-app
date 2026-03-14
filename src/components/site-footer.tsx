export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 px-6 py-10 dark:border-white/10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Stayfolio / Firebase portfolio build</p>
          <h2 className="mt-2 font-serif text-2xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">
            Distinct hotels, direct bookings, one-hotel operations.
          </h2>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Demo accounts</div>
          <div className="mt-2 text-sm text-[color:var(--muted)]">
            Guest: `guest@stayfolio.app`
            <br />
            Admin: `admin@alpineatlas.house`
            <br />
            Any password with 6+ chars works in demo mode.
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Payments</div>
          <div className="mt-2 text-sm text-[color:var(--muted)]">
            Checkout is intentionally disabled at the final step and records an `unavailable` payment status for portfolio realism.
          </div>
        </div>
      </div>
    </footer>
  );
}
