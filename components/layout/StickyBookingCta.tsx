"use client";

import { useState, useEffect } from "react";
import { useCalendly } from "@/lib/useCalendly";

interface StickyBookingCtaProps {
  label: string;
}

export function StickyBookingCta({ label }: StickyBookingCtaProps) {
  const [visible, setVisible] = useState(false);
  const { openCalendly } = useCalendly();

  useEffect(() => {
    const bookingSection = document.getElementById("reservas");

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const handleScroll = () => {
      if (window.scrollY < 400) {
        setVisible(false);
      }
    };

    if (bookingSection) {
      observer.observe(bookingSection);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-0 right-0 z-30 flex justify-center px-5 lg:hidden">
      <button
        onClick={openCalendly}
        className="w-full max-w-sm bg-gold px-6 py-4 text-center font-sans text-sm font-medium uppercase tracking-[0.15em] text-charcoal shadow-lg transition-colors hover:bg-sand cursor-pointer"
      >
        {label}
      </button>
    </div>
  );
}
