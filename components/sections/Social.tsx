"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

interface SocialDict {
  label: string;
  title: string;
  fallback: string;
  followButton: string;
}

interface SocialProps {
  dict: SocialDict;
}

export function Social({ dict }: SocialProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="redes" className="bg-ivory py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            label={dict.label}
            title={dict.title}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.2}>
          <div
            ref={containerRef}
            className="mx-auto mt-12 max-w-2xl overflow-hidden"
          >
            {shouldLoad && !embedError ? (
              <iframe
                src={siteConfig.social.instagramEmbedUrl}
                title="Instagram"
                className="mx-auto w-full border-0"
                style={{ height: "800px", maxWidth: "680px" }}
                loading="lazy"
                onError={() => setEmbedError(true)}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-charcoal/60">{dict.fallback}</p>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block bg-green-deep px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide text-cream transition-colors hover:bg-green-dark"
                >
                  {dict.followButton}
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
