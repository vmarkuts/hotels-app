"use client";

import { getApp, getApps, initializeApp } from "firebase/app";

import { getFirebaseWebConfig } from "@/lib/firebase/config";

export function getFirebaseClientApp() {
  const config = getFirebaseWebConfig();

  if (!config) {
    return null;
  }

  if (getApps().length > 0) {
    return getApp();
  }

  return initializeApp(config);
}
