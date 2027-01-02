"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useCalendly } from "@/lib/useCalendly";
import { siteConfig } from "@/lib/site-config";

interface ModalDict {
  title: string;
  back: string;
  duration30: string;
  duration60: string;
  bookNow: string;
  close: string;
}

interface ClassSelectionModalProps {
  category: "kids" | "adults" | null;
  onClose: () => void;
  dict: ModalDict;
  categoryTitle: string;
}

export function ClassSelectionModal({
  category,
  onClose,
  dict,
  categoryTitle,
}: ClassSelectionModalProps) {
  const { openCalendly } = useCalendly();

  useEffect(() => {
    if (category) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [category]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleSelect = (duration: 30 | 60) => {
    const events = siteConfig.calendlyEvents;
    let eventUrl = "";

    if (category === "adults") {
      eventUrl = duration === 30 ? events.adultos30 : events.adultos60;
    } else if (category === "kids") {
      eventUrl = duration === 30 ? events.ninos30 : events.ninos60;
    }

    if (eventUrl) {
      openCalendly(eventUrl);
    } else {
      openCalendly();
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 backdrop-blur-sm px-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-md bg-ivory p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center text-charcoal/60 hover:text-charcoal transition-colors cursor-pointer"
              aria-label={dict.close}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-gold">
              {categoryTitle}
            </p>
            <h3 className="mt-2 font-serif text-2xl text-charcoal">
              {dict.title}
            </h3>

            <div className="mt-8 flex flex-col gap-4">
              <button
                onClick={() => handleSelect(30)}
                className="flex items-center justify-between border border-charcoal/20 px-6 py-4 text-left transition-colors hover:border-gold hover:bg-gold/5 cursor-pointer"
              >
                <span className="font-sans text-base font-medium text-charcoal">
                  {dict.duration30}
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-charcoal/40">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <button
                onClick={() => handleSelect(60)}
                className="flex items-center justify-between border border-charcoal/20 px-6 py-4 text-left transition-colors hover:border-gold hover:bg-gold/5 cursor-pointer"
              >
                <span className="font-sans text-base font-medium text-charcoal">
                  {dict.duration60}
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-charcoal/40">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>

            <button
              onClick={onClose}
              className="mt-6 w-full text-center font-sans text-sm text-charcoal/50 hover:text-charcoal transition-colors cursor-pointer"
            >
              {dict.back}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
