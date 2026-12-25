"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/lib/site-config";
import { useCalendly } from "@/lib/useCalendly";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

interface NavDict {
  home: string;
  history: string;
  programs: string;
  video: string;
  gallery: string;
  booking: string;
  contact: string;
  bookNow: string;
  language: string;
}

interface HeaderProps {
  lang: Locale;
  dict: NavDict;
}

export function Header({ lang, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const { openCalendly } = useCalendly();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLabels: Record<string, string> = {
    home: dict.home,
    history: dict.history,
    programs: dict.programs,
    video: dict.video,
    gallery: dict.gallery,
    booking: dict.booking,
    contact: dict.contact,
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-colors duration-300",
          scrolled
            ? "bg-ivory/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <motion.a
            href={`/${lang}#inicio`}
            className={cn(
              "font-serif transition-all duration-300",
              scrolled
                ? "py-3 text-xl text-charcoal"
                : "py-5 text-2xl text-cream"
            )}
            aria-label={siteConfig.fullName}
          >
            RV Golf
          </motion.a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {siteConfig.nav.map((item) => (
              <a
                key={item.key}
                href={`/${lang}${item.href}`}
                className={cn(
                  "font-sans text-xs font-medium uppercase tracking-[0.15em] transition-colors",
                  scrolled
                    ? "text-charcoal/70 hover:text-green-deep"
                    : "text-cream/80 hover:text-cream"
                )}
              >
                {navLabels[item.key]}
              </a>
            ))}

            <LanguageSwitcher
              lang={lang}
              label={dict.language}
            />

            <button
              onClick={openCalendly}
              className="ml-2 bg-gold px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-charcoal transition-colors hover:bg-sand cursor-pointer"
            >
              {dict.bookNow}
            </button>
          </nav>

          <button
            onClick={() => setMobileOpen(true)}
            className={cn(
              "flex h-12 w-12 items-center justify-center lg:hidden transition-colors",
              scrolled ? "text-charcoal" : "text-cream"
            )}
            aria-label="Open menu"
          >
            <svg width="24" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M0 1h24M0 8h24M0 15h24" />
            </svg>
          </button>
        </div>
      </motion.header>

      <MobileNav
        lang={lang}
        dict={dict}
        navLabels={navLabels}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
