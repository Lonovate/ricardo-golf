"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { galleryImages } from "@/lib/media";
import type { Locale } from "@/lib/site-config";

interface GalleryDict {
  label: string;
  title: string;
  close: string;
  previous: string;
  next: string;
}

interface GalleryProps {
  lang: Locale;
  dict: GalleryDict;
}

export function Gallery({ lang, dict }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ isDragging: false, startX: 0, scrollLeft: 0 });
  const autoScrollRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);

  const images = galleryImages.map((img) => ({
    ...img,
    alt: img.alt[lang],
  }));

  // Render images twice for seamless loop
  const loopImages = [...images, ...images];

  // Auto-scroll with seamless loop
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || paused) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const speed = 0.5;
    // Width of one full set of images (half the scrollable content)
    const halfScroll = el.scrollWidth / 2;

    const scroll = () => {
      if (!el) return;
      el.scrollLeft += speed;

      // When we've scrolled past the first set, jump back seamlessly
      if (el.scrollLeft >= halfScroll) {
        el.scrollLeft -= halfScroll;
      }

      autoScrollRef.current = requestAnimationFrame(scroll);
    };

    autoScrollRef.current = requestAnimationFrame(scroll);

    return () => {
      if (autoScrollRef.current) cancelAnimationFrame(autoScrollRef.current);
    };
  }, [paused]);

  const pauseAutoScroll = useCallback(() => setPaused(true), []);
  const resumeAutoScroll = useCallback(() => setPaused(false), []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    pauseAutoScroll();
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      isDragging: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    el.style.cursor = "grabbing";
  }, [pauseAutoScroll]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el || !dragRef.current.isDragging) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragRef.current.startX) * 1.5;
    el.scrollLeft = dragRef.current.scrollLeft - walk;
  }, []);

  const handleMouseUp = useCallback(() => {
    if (scrollRef.current) scrollRef.current.style.cursor = "grab";
    dragRef.current.isDragging = false;
    setTimeout(resumeAutoScroll, 3000);
  }, [resumeAutoScroll]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    );
  }, [images.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % images.length : null
    );
  }, [images.length]);

  return (
    <section id="galeria" className="bg-ivory py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading label={dict.label} title={dict.title} />
        </Reveal>
      </Container>

      <div className="mt-12 overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12 cursor-grab select-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={pauseAutoScroll}
          onTouchEnd={() => setTimeout(resumeAutoScroll, 3000)}
        >
          {loopImages.map((img, i) => (
            <button
              key={i}
              onClick={() => {
                if (!dragRef.current.isDragging)
                  setLightboxIndex(i % images.length);
              }}
              className="group relative shrink-0 overflow-hidden focus-visible:outline-2 focus-visible:outline-gold"
              aria-label={img.alt}
            >
              <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 384px"
                />
                <div className="absolute inset-0 bg-charcoal/0 transition-colors group-hover:bg-charcoal/10" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          labels={{ close: dict.close, previous: dict.previous, next: dict.next }}
        />
      )}
    </section>
  );
}
