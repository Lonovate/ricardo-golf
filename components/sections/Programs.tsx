"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { programImages } from "@/lib/media";
import type { Locale } from "@/lib/site-config";

interface ProgramItem {
  title: string;
  description: string;
}

interface ProgramsDict {
  label: string;
  title: string;
  items: ProgramItem[];
}

interface ProgramsProps {
  lang: Locale;
  dict: ProgramsDict;
}

export function Programs({ lang, dict }: ProgramsProps) {
  return (
    <section id="programas" className="bg-cream py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading label={dict.label} title={dict.title} />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dict.items.map((item, i) => {
            const image = programImages[i];
            return (
              <Reveal key={i} delay={i * 0.15}>
                <article className="group relative overflow-hidden bg-ivory">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    {image && (
                      <Image
                        src={image.src}
                        alt={image.alt[lang]}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <h3 className="font-serif text-2xl text-cream sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
