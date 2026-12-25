import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  return siteConfig.locales.flatMap((lang) => [
    {
      url: `${baseUrl}/${lang}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(
          siteConfig.locales.map((l) => [l, `${baseUrl}/${l}`])
        ),
      },
    },
    {
      url: `${baseUrl}/${lang}/privacy`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(
          siteConfig.locales.map((l) => [l, `${baseUrl}/${l}/privacy`])
        ),
      },
    },
  ]);
}
