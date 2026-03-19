"use client";

import * as React from "react";
import {
  CookieConsent,
  useCookieConsent,
} from "@/components/landing/cookie-consent";
import { Analytics } from "@/components/landing/analytics";

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const { consent, preferences, mounted, acceptAll, rejectAll, saveCustom, hasConsented } =
    useCookieConsent();

  return (
    <>
      <Analytics />
      {children}
      {mounted && !hasConsented && (
        <CookieConsent
          preferences={preferences}
          onAcceptAll={acceptAll}
          onRejectAll={rejectAll}
          onSaveCustom={saveCustom}
        />
      )}
    </>
  );
}
