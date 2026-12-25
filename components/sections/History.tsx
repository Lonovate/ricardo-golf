import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { historyImage } from "@/lib/media";
import type { Locale } from "@/lib/site-config";

interface HistoryDict {
  label: string;
  title: string;
  text: string;
}

interface HistoryProps {
  lang: Locale;
  dict: HistoryDict;
}

export function History({ lang, dict }: HistoryProps) {
  return (
    <section id="historia" className="py-24 lg:py-32 bg-ivory">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <Reveal direction="left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={historyImage.src}
                alt={historyImage.alt[lang]}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.2}>
            <div className="lg:py-8">
              <SectionHeading label={dict.label} title={dict.title} />
              <p className="mt-8 max-w-lg font-sans text-base leading-relaxed text-charcoal/70 sm:text-lg">
                {dict.text}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
