import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "./dictionaries";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/lib/site-config";
import { Hero } from "@/components/sections/Hero";
import { History } from "@/components/sections/History";
import { Programs } from "@/components/sections/Programs";
import { VideoFeature } from "@/components/sections/VideoFeature";
import { Gallery } from "@/components/sections/Gallery";
import { Credentials } from "@/components/sections/Credentials";
import { Social } from "@/components/sections/Social";
import { Contact } from "@/components/sections/Contact";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const locale = lang as Locale;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.fullName,
    description: dict.meta.description,
    url: `${siteConfig.url}/${lang}`,
    image: `${siteConfig.url}/og-image.jpg`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero lang={locale} dict={dict.hero} />
      <History lang={locale} dict={dict.history} />
      <Programs lang={locale} dict={dict.programs} />
      <VideoFeature lang={locale} dict={dict.video} />
      <Gallery lang={locale} dict={dict.gallery} />
      <Credentials dict={dict.credentials} />
      {/* <Social dict={dict.social} /> */}
      <Contact lang={locale} dict={dict.contact} />
    </>
  );
}
