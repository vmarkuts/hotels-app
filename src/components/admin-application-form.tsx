"use client";

import { useState } from "react";

import { translate } from "@/lib/i18n";
import { useLocale } from "@/components/providers";

export function AdminApplicationForm() {
  const { locale } = useLocale();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <div className="panel">
        <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Hotel operator onboarding</div>
        <h1 className="mt-4 font-serif text-5xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">
          {translate(locale, "applyTitle")}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
          This is intentionally an on-hold flow. Submitted applications require manual approval via Firebase Console or the helper script before dashboard access is granted.
        </p>

        <form
          className="mt-10 grid gap-4 md:grid-cols-2"
          onSubmit={async (event) => {
            event.preventDefault();
            setPending(true);
            setMessage(null);

            const formData = new FormData(event.currentTarget);

            try {
              const response = await fetch("/api/applications", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: String(formData.get("name") ?? ""),
                  email: String(formData.get("email") ?? ""),
                  phone: String(formData.get("phone") ?? ""),
                  hotelName: String(formData.get("hotelName") ?? ""),
                  city: String(formData.get("city") ?? ""),
                  message: String(formData.get("message") ?? ""),
                }),
              });
              const payload = (await response.json()) as { error?: string };

              if (!response.ok) {
                throw new Error(payload.error ?? "Application failed.");
              }

              event.currentTarget.reset();
              setMessage(translate(locale, "applySuccess"));
            } catch (error) {
              setMessage(error instanceof Error ? error.message : "Application failed.");
            } finally {
              setPending(false);
            }
          }}
        >
          <label className="field">
            <span>Name</span>
            <input name="name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
          <label className="field">
            <span>Phone</span>
            <input name="phone" required />
          </label>
          <label className="field">
            <span>Hotel name</span>
            <input name="hotelName" required />
          </label>
          <label className="field md:col-span-2">
            <span>City</span>
            <input name="city" required />
          </label>
          <label className="field md:col-span-2">
            <span>Why this platform?</span>
            <textarea name="message" rows={5} required />
          </label>
          <div className="md:col-span-2">
            <button type="submit" className="button-primary" disabled={pending}>
              {pending ? "Submitting..." : "Submit application"}
            </button>
          </div>
        </form>

        {message ? <div className="mt-6 rounded-2xl bg-[color:var(--sand)] p-4 text-sm dark:bg-white/10">{message}</div> : null}
      </div>
    </div>
  );
}
