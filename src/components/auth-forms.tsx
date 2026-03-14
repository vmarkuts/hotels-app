"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/components/providers";

type Mode = "login" | "register" | "forgot";

export function AuthPanel({ mode }: { mode: Mode }) {
  const router = useRouter();
  const auth = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-black/10 bg-white/80 p-8 shadow-[0_30px_120px_rgba(28,18,13,0.12)] dark:border-white/10 dark:bg-white/5">
      <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
        {mode === "login" ? "Guest / admin access" : mode === "register" ? "Create guest account" : "Reset password"}
      </div>
      <h1 className="mt-3 font-serif text-4xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">
        {mode === "login" ? "Welcome back" : mode === "register" ? "Open your guest account" : "Reset access"}
      </h1>
      <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
        Demo mode supports two seeded emails: `guest@stayfolio.app` and `admin@alpineatlas.house`.
      </p>

      <form
        className="mt-8 space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          setPending(true);
          setMessage(null);

          try {
            if (mode === "login") {
              await auth.signIn(email, password);
              router.push(email.includes("admin") ? "/admin" : "/bookings");
            } else if (mode === "register") {
              await auth.register(name, email, password);
              router.push("/bookings");
            } else {
              await auth.resetPassword(email);
              setMessage("Password reset processed. In demo mode this acts as a validation check.");
            }
          } catch (error) {
            setMessage(error instanceof Error ? error.message : "Something went wrong.");
          } finally {
            setPending(false);
          }
        }}
      >
        {mode === "register" ? (
          <label className="field">
            <span>Full name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
        ) : null}
        <label className="field">
          <span>Email</span>
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        {mode !== "forgot" ? (
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </label>
        ) : null}

        <button type="submit" className="button-primary w-full" disabled={pending}>
          {pending ? "Working..." : mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Send reset"}
        </button>
      </form>

      {message ? <div className="mt-4 rounded-2xl bg-[color:var(--sand)] p-4 text-sm dark:bg-white/10">{message}</div> : null}

      <div className="mt-6 flex flex-wrap gap-4 text-sm text-[color:var(--muted)]">
        {mode !== "login" ? <Link href="/login">Already have an account?</Link> : null}
        {mode !== "register" ? <Link href="/register">Need a guest account?</Link> : null}
        {mode !== "forgot" ? <Link href="/forgot-password">Forgot password?</Link> : null}
      </div>
    </div>
  );
}
