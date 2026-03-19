"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "bo_cookie_consent";

function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    const { preferences } = JSON.parse(stored);
    return preferences?.analytics === true;
  } catch {
    return false;
  }
}

function hasMarketingConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    const { preferences } = JSON.parse(stored);
    return preferences?.marketing === true;
  } catch {
    return false;
  }
}

// ─── GA4 ──────────────────────────────────────────────────────────────────────

function GA4Script() {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
  if (!GA_ID) return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { anonymize_ip: true });
          `,
        }}
      />
    </>
  );
}

// ─── Meta Pixel ───────────────────────────────────────────────────────────────

function MetaPixelScript() {
  const PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
  if (!PIXEL_ID) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}');
          fbq('track', 'PageView');
        `,
      }}
    />
  );
}

// ─── LinkedIn Insight ─────────────────────────────────────────────────────────

function LinkedInInsightScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          _linkedin_data_partner_id = "YOUR_LINKEDIN_PARTNER_ID";
          (function(l) {
            if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);})(window.lintrk);
        `,
      }}
    />
  );
}

// ─── Analytics ───────────────────────────────────────────────────────────────

export function Analytics() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Delay slightly to allow consent to be read after mount
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return null;

  return (
    <>
      {hasAnalyticsConsent() && (
        <>
          <GA4Script />
          <LinkedInInsightScript />
        </>
      )}
      {hasMarketingConsent() && <MetaPixelScript />}
    </>
  );
}

// ─── Track helper (for programmatic events) ───────────────────────────────────

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  // GA4
  if (hasAnalyticsConsent() && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  // Meta Pixel
  if (hasMarketingConsent() && typeof window.fbq === "function") {
    window.fbq("track", eventName, params);
  }
}

// Augment window for TypeScript
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    lintrk?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}
