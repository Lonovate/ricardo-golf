"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { heroImage } from "@/lib/media";
import type { Locale } from "@/lib/site-config";

interface HeroDict {
  tagline: string;
  title: string;
  subtitle: string;
  cta: string;
}

interface HeroProps {
  lang: Locale;
  dict: HeroDict;
}

export function Hero({ lang, dict }: HeroProps) {
  const scrollToPrograms = () => {
    document.getElementById("programas")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <Image
        src={heroImage.src}
        alt={heroImage.alt[lang]}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/10" />

      <div className="relative z-10 w-full px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mb-4 block font-sans text-xs font-medium uppercase tracking-[0.25em] text-gold"
          >
            {dict.tagline}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-3xl font-serif text-[clamp(2.5rem,8vw,6rem)] leading-[0.95] text-cream"
          >
            {dict.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-6 max-w-lg font-sans text-base leading-relaxed text-cream/80 sm:text-lg"
          >
            {dict.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="mt-10"
          >
            <button
              onClick={scrollToPrograms}
              className="inline-block bg-gold px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.15em] text-charcoal transition-colors hover:bg-sand cursor-pointer"
            >
              {dict.cta}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
