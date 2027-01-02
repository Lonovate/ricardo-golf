"use client";

import { useEffect, useCallback } from "react";
import { siteConfig } from "./site-config";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

export function useCalendly() {
  useEffect(() => {
    if (!document.querySelector("link[data-calendly]")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      link.setAttribute("data-calendly", "true");
      document.head.appendChild(link);
    }

    if (!document.querySelector("script[data-calendly]")) {
      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.setAttribute("data-calendly", "true");
      document.head.appendChild(script);
    }
  }, []);

  const openCalendly = useCallback((eventUrl?: string) => {
    const base = eventUrl || siteConfig.calendlyUrl;
    if (!base || !window.Calendly) return;

    const url = `${base}?hide_event_type_details=1&hide_gdpr_banner=1`;
    window.Calendly.initPopupWidget({ url });
  }, []);

  return { openCalendly };
}
