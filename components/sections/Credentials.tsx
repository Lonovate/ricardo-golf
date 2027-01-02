"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface PgtaaDict {
  name: string;
  fullName: string;
  detail: string;
  year: string;
  membership: string;
  cta: string;
  modalTitle: string;
  yearLabel: string;
  membershipLabel: string;
  close: string;
}

interface PgaCoachDict {
  name: string;
  fullName: string;
  detail: string;
  cta: string;
  modalTitle: string;
  close: string;
}

interface CredentialsDict {
  label: string;
  title: string;
  pgtaa: PgtaaDict;
  pgaCoach: PgaCoachDict;
}

interface CredentialsProps {
  dict: CredentialsDict;
}

function CredentialModal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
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
            className="relative w-full max-w-lg bg-ivory p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Credentials({ dict }: CredentialsProps) {
  const [showPgtaa, setShowPgtaa] = useState(false);
  const [showAdm, setShowAdm] = useState(false);

  return (
    <>
      <section id="credenciales" className="bg-cream py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              label={dict.label}
              title={dict.title}
              align="center"
            />
          </Reveal>

          <div className="mx-auto mt-16 grid max-w-3xl gap-8 sm:grid-cols-2">
            {/* PGTAA Card */}
            <Reveal delay={0.1}>
              <div className="flex flex-col items-center bg-ivory p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
                    <path d="M9 12l2 2 4-4" />
                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-xl text-charcoal">
                  {dict.pgtaa.name}
                </h3>
                <p className="mt-1 text-xs text-charcoal/60 italic">
                  {dict.pgtaa.fullName}
                </p>
                <p className="mt-3 text-sm text-charcoal/70">
                  {dict.pgtaa.detail} &middot; {dict.pgtaa.year}
                </p>
                <button
                  onClick={() => setShowPgtaa(true)}
                  className="mt-5 bg-green-deep px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-wide text-cream transition-colors hover:bg-green-dark cursor-pointer"
                >
                  {dict.pgtaa.cta}
                </button>
              </div>
            </Reveal>

            {/* PGA.COACH Card */}
            <Reveal delay={0.2}>
              <div className="flex flex-col items-center bg-ivory p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    <path d="M9 10l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-xl text-charcoal">
                  {dict.pgaCoach.name}
                </h3>
                <p className="mt-1 text-xs text-charcoal/60 italic">
                  {dict.pgaCoach.fullName}
                </p>
                <p className="mt-3 text-sm text-charcoal/70">
                  {dict.pgaCoach.detail}
                </p>
                <button
                  onClick={() => setShowAdm(true)}
                  className="mt-5 bg-green-deep px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-wide text-cream transition-colors hover:bg-green-dark cursor-pointer"
                >
                  {dict.pgaCoach.cta}
                </button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* PGTAA Modal */}
      <CredentialModal open={showPgtaa} onClose={() => setShowPgtaa(false)}>
        <button
          onClick={() => setShowPgtaa(false)}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center text-charcoal/60 hover:text-charcoal transition-colors cursor-pointer"
          aria-label={dict.pgtaa.close}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-center font-serif text-2xl text-charcoal">
          {dict.pgtaa.modalTitle}
        </h3>

        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/10">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
              <path d="M9 12l2 2 4-4" />
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
            </svg>
          </div>

          <div className="text-center">
            <p className="font-sans text-sm font-medium uppercase tracking-wide text-charcoal/60">
              {dict.pgtaa.fullName}
            </p>
            <p className="mt-1 font-serif text-lg text-charcoal">
              Ricardo Velazquez
            </p>
            <p className="mt-1 text-sm text-charcoal/70">
              {dict.pgtaa.detail}
            </p>
          </div>

          <div className="grid w-full max-w-xs grid-cols-2 gap-4">
            <div className="bg-gold/10 p-4 text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-charcoal/60">
                {dict.pgtaa.yearLabel}
              </p>
              <p className="mt-1 font-serif text-2xl text-gold">
                {dict.pgtaa.year}
              </p>
            </div>
            <div className="bg-gold/10 p-4 text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-charcoal/60">
                {dict.pgtaa.membershipLabel}
              </p>
              <p className="mt-1 font-serif text-2xl text-gold">
                {dict.pgtaa.membership}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowPgtaa(false)}
            className="bg-gold px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide text-charcoal transition-colors hover:bg-sand cursor-pointer"
          >
            {dict.pgtaa.close}
          </button>
        </div>
      </CredentialModal>

      {/* ADM Certificate Modal */}
      <CredentialModal open={showAdm} onClose={() => setShowAdm(false)}>
        <button
          onClick={() => setShowAdm(false)}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center text-charcoal/60 hover:text-charcoal transition-colors cursor-pointer"
          aria-label={dict.pgaCoach.close}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-center font-serif text-2xl text-charcoal">
          {dict.pgaCoach.modalTitle}
        </h3>

        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/10">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              <path d="M9 10l2 2 4-4" />
            </svg>
          </div>

          <div className="text-center">
            <p className="font-sans text-xs font-medium uppercase tracking-wide text-green-deep">
              {dict.pgaCoach.name}
            </p>
            <p className="mt-2 font-serif text-lg text-charcoal">
              Certificate of Completion
            </p>
            <p className="mt-1 text-sm text-charcoal/70">
              Ricardo Velazquez
            </p>
            <p className="mt-3 text-sm text-charcoal/60">
              {dict.pgaCoach.fullName}
            </p>
            <p className="mt-1 text-sm text-charcoal/60">
              {dict.pgaCoach.detail}
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAdm(false)}
            className="bg-gold px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide text-charcoal transition-colors hover:bg-sand cursor-pointer"
          >
            {dict.pgaCoach.close}
          </button>
        </div>
      </CredentialModal>
    </>
  );
}
