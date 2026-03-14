"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider } from "next-themes";

import { getFirebaseClientApp } from "@/lib/firebase/client";
import { locales } from "@/lib/i18n";
import type { Locale, ThemeMode, UserProfile } from "@/lib/types";

type AuthContextValue = {
  currentUser: UserProfile | null;
  loading: boolean;
  mode: "demo" | "firebase";
  signIn: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const DEMO_USERS: UserProfile[] = [
  { id: "guest-demo", email: "guest@stayfolio.app", name: "Lina Guest", role: "guest", status: "active" },
  { id: "admin-alpine", email: "admin@alpineatlas.house", name: "Noah Atlas", role: "hotel_admin", hotelId: "hotel-alpine", status: "active" },
];

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"demo" | "firebase">("demo");

  useEffect(() => {
    const app = getFirebaseClientApp();

    if (!app) {
      const session = window.localStorage.getItem("hotels-app.demo-session");

      if (session) {
        setCurrentUser(JSON.parse(session) as UserProfile);
      }

      setMode("demo");
      setLoading(false);
      return;
    }

    setMode("firebase");

    let unsubscribe: () => void = () => undefined;

    void import("firebase/auth").then(async ({ getAuth, onAuthStateChanged }) => {
      const auth = getAuth(app);
      unsubscribe = onAuthStateChanged(auth, (user) => {
        if (!user) {
          setCurrentUser(null);
          setLoading(false);
          return;
        }

        setCurrentUser({
          id: user.uid,
          email: user.email ?? "",
          name: user.displayName ?? user.email?.split("@")[0] ?? "Guest",
          role: "guest",
          status: "active",
        });
        setLoading(false);
      });
    });

    return () => unsubscribe();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      currentUser,
      loading,
      mode,
      signIn: async (email, password) => {
        if (mode === "firebase") {
          const app = getFirebaseClientApp();

          if (!app) {
            throw new Error("Firebase is not configured.");
          }

          const { getAuth, signInWithEmailAndPassword } = await import("firebase/auth");
          await signInWithEmailAndPassword(getAuth(app), email, password);
          return;
        }

        const user = DEMO_USERS.find((candidate) => candidate.email.toLowerCase() === email.toLowerCase());

        if (!user || password.length < 6) {
          throw new Error("Use a known demo email and a password with at least 6 characters.");
        }

        window.localStorage.setItem("hotels-app.demo-session", JSON.stringify(user));
        setCurrentUser(user);
      },
      register: async (name, email, password) => {
        if (mode === "firebase") {
          const app = getFirebaseClientApp();

          if (!app) {
            throw new Error("Firebase is not configured.");
          }

          const { getAuth, createUserWithEmailAndPassword, updateProfile } = await import("firebase/auth");
          const credential = await createUserWithEmailAndPassword(getAuth(app), email, password);
          await updateProfile(credential.user, { displayName: name });
          setCurrentUser({
            id: credential.user.uid,
            email,
            name,
            role: "guest",
            status: "active",
          });
          return;
        }

        const user = {
          id: crypto.randomUUID(),
          email,
          name,
          role: "guest" as const,
          status: "active" as const,
        };

        window.localStorage.setItem("hotels-app.demo-session", JSON.stringify(user));
        setCurrentUser(user);
      },
      signOut: async () => {
        if (mode === "firebase") {
          const app = getFirebaseClientApp();

          if (app) {
            const { getAuth, signOut } = await import("firebase/auth");
            await signOut(getAuth(app));
          }
        }

        window.localStorage.removeItem("hotels-app.demo-session");
        setCurrentUser(null);
      },
      resetPassword: async (email) => {
        if (mode === "firebase") {
          const app = getFirebaseClientApp();

          if (!app) {
            throw new Error("Firebase is not configured.");
          }

          const { getAuth, sendPasswordResetEmail } = await import("firebase/auth");
          await sendPasswordResetEmail(getAuth(app), email);
          return;
        }

        if (!email.includes("@")) {
          throw new Error("Enter a valid email.");
        }
      },
    }),
    [currentUser, loading, mode],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") {
      return "en";
    }

    const stored = window.localStorage.getItem("hotels-app.locale") as Locale | null;
    return stored && locales.includes(stored) ? stored : "en";
  });

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale: (nextLocale) => {
        setLocaleState(nextLocale);
        window.localStorage.setItem("hotels-app.locale", nextLocale);
      },
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LocaleProvider>
        <AuthProvider>{children}</AuthProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AppProviders.");
  }

  return context;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within AppProviders.");
  }

  return context;
}

export const themeModes: ThemeMode[] = ["light", "dark", "system"];
