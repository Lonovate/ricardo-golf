import { siteConfig } from "./site-config";
import type { Locale } from "./site-config";

export const locales = siteConfig.locales;
export const defaultLocale = siteConfig.defaultLocale;

export function isValidLocale(lang: string): lang is Locale {
  return (locales as readonly string[]).includes(lang);
}

export function getLocalizedPath(lang: Locale, path: string = "") {
  return `/${lang}${path}`;
}

export function getAlternateLinks(path: string = "") {
  return locales.map((lang) => ({
    hrefLang: lang,
    href: `${siteConfig.url}/${lang}${path}`,
  }));
}
