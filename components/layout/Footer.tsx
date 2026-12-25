"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/lib/site-config";

interface FooterDict {
  rights: string;
  privacy: string;
  credit: string;
}

interface FooterProps {
  lang: Locale;
  dict: FooterDict;
}

export function Footer({ lang, dict }: FooterProps) {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer className="bg-charcoal py-12 text-cream/60">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <span className="font-serif text-lg text-cream">RV Golf</span>
            <p className="mt-1 text-sm">
              &copy; {year} {siteConfig.fullName}. {dict.rights}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-end">
            <a
              href={`/${lang}/privacy`}
              className="text-sm transition-colors hover:text-cream"
            >
              {dict.privacy}
            </a>
            <p className="text-xs">
              {dict.credit}{" "}
              <a
                href={siteConfig.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold transition-colors hover:text-sand"
              >
                {siteConfig.credit.text}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
