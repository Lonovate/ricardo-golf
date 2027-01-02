"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ClassSelectionModal } from "@/components/ui/ClassSelectionModal";
import { programImages } from "@/lib/media";
import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/lib/site-config";

interface ProgramItem {
  key: string;
  title: string;
  duration: string;
  detail: string;
  price: string;
  cta: string;
}

interface ModalDict {
  title: string;
  back: string;
  duration30: string;
  duration60: string;
  bookNow: string;
  close: string;
}

interface ProgramsDict {
  label: string;
  title: string;
  items: ProgramItem[];
  modal: ModalDict;
  whatsappMessage: string;
}

interface ProgramsProps {
  lang: Locale;
  dict: ProgramsDict;
}

export function Programs({ lang, dict }: ProgramsProps) {
  const [modalCategory, setModalCategory] = useState<"kids" | "adults" | null>(null);

  const handleCardClick = (item: ProgramItem) => {
    if (item.key === "groups") {
      const phone = siteConfig.whatsappNumber;
      const message = encodeURIComponent(dict.whatsappMessage);
      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    } else {
      setModalCategory(item.key as "kids" | "adults");
    }
  };

  return (
    <>
      <section id="programas" className="bg-cream py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading label={dict.label} title={dict.title} />
          </Reveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dict.items.map((item, i) => {
              const image = programImages[i];
              const isGroup = item.key === "groups";
              return (
                <Reveal key={item.key} delay={i * 0.15}>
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
                        <p className="mt-2 text-sm text-cream/80">
                          {item.duration}
                        </p>
                        {item.detail && (
                          <p className="mt-1 text-sm text-cream/70">
                            {item.detail}
                          </p>
                        )}
                        {item.price && (
                          <p className="mt-2 font-serif text-lg italic text-gold">
                            {item.price}
                          </p>
                        )}
                        <button
                          onClick={() => handleCardClick(item)}
                          className={`mt-4 inline-block px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide transition-colors cursor-pointer ${
                            isGroup
                              ? "bg-ivory text-charcoal hover:bg-cream"
                              : "bg-gold text-charcoal hover:bg-sand"
                          }`}
                        >
                          {item.cta}
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <ClassSelectionModal
        category={modalCategory}
        onClose={() => setModalCategory(null)}
        dict={dict.modal}
        categoryTitle={
          modalCategory
            ? dict.items.find((i) => i.key === modalCategory)?.title ?? ""
            : ""
        }
      />
    </>
  );
}
