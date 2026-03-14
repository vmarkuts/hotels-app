"use client";

import Link from "next/link";

import { useAuth } from "@/components/providers";

export function GuestGate({
  children,
  message,
}: {
  children: React.ReactNode;
  message: string;
}) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="panel">Loading account state...</div>;
  }

  if (!currentUser || currentUser.role !== "guest") {
    return (
      <div className="panel space-y-4">
        <p>{message}</p>
        <Link href="/login" className="button-primary inline-flex">
          Log in as guest
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}

export function AdminGate({
  children,
  message,
}: {
  children: React.ReactNode;
  message: string;
}) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="panel">Loading admin state...</div>;
  }

  if (!currentUser || currentUser.role !== "hotel_admin" || !currentUser.hotelId) {
    return (
      <div className="panel space-y-4">
        <p>{message}</p>
        <Link href="/login" className="button-primary inline-flex">
          Log in as hotel admin
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
