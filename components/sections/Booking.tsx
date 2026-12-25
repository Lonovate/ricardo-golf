"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/lib/site-config";

interface BookingDict {
  label: string;
  title: string;
  subtitle: string;
  fallback: string;
  fallbackCta: string;
}

interface BookingProps {
  lang: Locale;
  dict: BookingDict;
}

export function Booking({ lang, dict }: BookingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const hasCalendly = !!siteConfig.calendlyUrl;

  const calendlyIframeUrl = hasCalendly
    ? `${siteConfig.calendlyUrl}?hide_event_type_details=1&hide_gdpr_banner=1`
    : null;

  useEffect(() => {
    if (!hasCalendly) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasCalendly]);

  return (
    <section id="reservas" className="bg-cream pt-24 lg:pt-32 pb-0">
      <Container>
        <Reveal>
          <div className="text-center">
            <SectionHeading
              label={dict.label}
              title={dict.title}
              align="center"
            />
            <p className="mx-auto mt-4 max-w-md text-base text-charcoal/60">
              {dict.subtitle}
            </p>
          </div>
        </Reveal>
      </Container>

      <Reveal delay={0.2}>
        <div
          ref={containerRef}
          className="mt-12"
          style={{ backgroundColor: "#f7f7f7" }}
        >
          {hasCalendly ? (
            shouldLoad ? (
              <iframe
                src={calendlyIframeUrl!}
                title="Calendly"
                width="100%"
                frameBorder="0"
                scrolling="no"
                className="border-0 block"
                style={{ height: "750px", minWidth: "320px" }}
              />
            ) : (
              <div
                className="flex items-center justify-center"
                style={{ height: "750px" }}
              >
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-green-deep border-t-transparent" />
              </div>
            )
          ) : (
            <div className="flex flex-col items-center text-center py-16">
              <p className="max-w-sm text-lg text-charcoal/60">
                {dict.fallback}
              </p>
              <a
                href={`/${lang}#contacto`}
                className="mt-6 bg-green-deep px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide text-cream transition-colors hover:bg-green-dark"
              >
                {dict.fallbackCta}
              </a>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
