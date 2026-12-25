"use client";

import { useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/site-config";

const SCROLL_KEY = "lang-switch-scroll";

interface LanguageSwitcherProps {
  lang: Locale;
  label: string;
  compact?: boolean;
}

export function LanguageSwitcher({ lang, label, compact = false }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  const targetLang = lang === "es" ? "en" : "es";
  const newPath = pathname.replace(`/${lang}`, `/${targetLang}`);

  // Restore scroll position after language switch
  useEffect(() => {
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved) {
      sessionStorage.removeItem(SCROLL_KEY);
      const y = parseInt(saved, 10);
      // Wait for layout to settle
      requestAnimationFrame(() => {
        window.scrollTo(0, y);
      });
    }
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
      router.push(newPath);
    },
    [newPath, router]
  );

  return (
    <a
      href={newPath}
      onClick={handleClick}
      className={
        compact
          ? "flex h-10 w-10 items-center justify-center text-sm font-medium tracking-wide transition-colors hover:text-gold"
          : "font-sans text-xs font-medium uppercase tracking-[0.15em] transition-colors hover:text-gold"
      }
      aria-label={`Switch to ${targetLang === "es" ? "Spanish" : "English"}`}
    >
      {label}
    </a>
  );
}
