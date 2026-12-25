"use client";

import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/lib/site-config";
import { useCalendly } from "@/lib/useCalendly";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface MobileNavProps {
  lang: Locale;
  dict: { bookNow: string; language: string };
  navLabels: Record<string, string>;
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ lang, dict, navLabels, open, onClose }: MobileNavProps) {
  const { openCalendly } = useCalendly();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-green-deep"
        >
          <div className="flex h-full flex-col px-8 py-6">
            <div className="flex items-center justify-between">
              <span className="font-serif text-2xl text-cream">RV Golf</span>
              <button
                onClick={onClose}
                className="flex h-12 w-12 items-center justify-center text-cream"
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="mt-16 flex flex-1 flex-col gap-1" aria-label="Mobile navigation">
              {siteConfig.nav.map((item, i) => (
                <motion.a
                  key={item.key}
                  href={`/${lang}${item.href}`}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="py-3 font-serif text-3xl text-cream/90 transition-colors hover:text-gold"
                >
                  {navLabels[item.key]}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-cream/20 pt-6 pb-4">
              <LanguageSwitcher lang={lang} label={dict.language} />
              <button
                onClick={() => { onClose(); openCalendly(); }}
                className="bg-gold px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide text-charcoal transition-colors hover:bg-sand cursor-pointer"
              >
                {dict.bookNow}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
