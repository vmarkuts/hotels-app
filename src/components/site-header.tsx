"use client";

import Link from "next/link";
import { Moon, Palette, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { translate } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { themeModes, useAuth, useLocale } from "@/components/providers";

export function SiteHeader() {
  const { currentUser, signOut } = useAuth();
  const { locale, setLocale } = useLocale();
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[color:var(--surface)]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[color:var(--surface-dark)]/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="group">
            <div className="text-xs uppercase tracking-[0.45em] text-[color:var(--muted)]">Stayfolio</div>
            <div className="font-serif text-xl tracking-[0.08em] text-[color:var(--ink)] dark:text-[color:var(--paper)]">
              Hotels App
            </div>
          </Link>
          <nav className="hidden items-center gap-4 text-sm md:flex">
            <Link href="/hotels" className="nav-link">
              {translate(locale, "navHotels")}
            </Link>
            <Link href="/apply-hotel-admin" className="nav-link">
              {translate(locale, "navApply")}
            </Link>
            <Link href="/bookings" className="nav-link">
              {translate(locale, "navGuestBookings")}
            </Link>
            <Link href="/admin" className="nav-link">
              {translate(locale, "navAdmin")}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 rounded-full border border-black/10 bg-white/60 p-1 dark:border-white/10 dark:bg-white/5 md:flex">
            {(["en", "de", "fr"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] transition",
                  locale === code
                    ? "bg-[color:var(--accent)] text-white"
                    : "text-[color:var(--muted)] hover:text-[color:var(--ink)] dark:hover:text-[color:var(--paper)]",
                )}
              >
                {code}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-1 rounded-full border border-black/10 bg-white/60 p-1 dark:border-white/10 dark:bg-white/5 md:flex">
            {themeModes.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setTheme(theme)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] transition",
                  theme === resolvedTheme
                    ? "bg-[color:var(--ink)] text-[color:var(--paper)] dark:bg-[color:var(--paper)] dark:text-[color:var(--ink-dark)]"
                    : "text-[color:var(--muted)]",
                )}
                aria-label={theme}
              >
                {theme === "light" ? <Sun className="size-4" /> : theme === "dark" ? <Moon className="size-4" /> : <Palette className="size-4" />}
              </button>
            ))}
          </div>

          {currentUser ? (
            <div className="flex items-center gap-3 text-sm">
              <div className="hidden text-right md:block">
                <div className="text-[color:var(--ink)] dark:text-[color:var(--paper)]">{currentUser.name}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">{currentUser.role}</div>
              </div>
              <button type="button" onClick={() => void signOut()} className="button-secondary">
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="button-secondary">
                Log in
              </Link>
              <Link href="/register" className="button-primary">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
