import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, getDictionary } from "../dictionaries";
import { Container } from "@/components/ui/Container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return {
    title: dict.privacy.title,
    description: dict.privacy.intro,
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.privacy;

  return (
    <div className="pt-32 pb-24 bg-ivory">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 inline-block bg-gold/20 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gold">
            {p.draft}
          </div>

          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] text-charcoal">
            {p.title}
          </h1>

          <p className="mt-2 text-sm text-charcoal/50">
            {p.lastUpdated}: 2025-01-01
          </p>

          <p className="mt-8 text-base leading-relaxed text-charcoal/70">
            {p.intro}
          </p>

          {p.sections.map((section, i) => (
            <div key={i} className="mt-10">
              <h2 className="font-serif text-xl text-charcoal">
                {section.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/70">
                {section.content}
              </p>
            </div>
          ))}

          <div className="mt-16 border-t border-charcoal/10 pt-8">
            <a
              href={`/${lang}`}
              className="font-sans text-sm font-medium text-green-deep transition-colors hover:text-green-dark"
            >
              &larr; {lang === "es" ? "Volver al inicio" : "Back to home"}
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
