"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import type { Locale } from "@/lib/site-config";

interface ContactDict {
  label: string;
  title: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  messagePlaceholder: string;
}

interface ContactProps {
  lang: Locale;
  dict: ContactDict;
}

type FormStatus = "idle" | "sending" | "success" | "error";

export function Contact({ lang, dict }: ContactProps) {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    const body = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      message: formData.get("message") as string,
      _honey: formData.get("_honey") as string,
    };

    try {
      const res = await fetch(`/${lang}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full border border-charcoal/15 bg-ivory px-4 py-3 font-sans text-base text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-green-deep focus:outline-none";

  return (
    <section id="contacto" className="bg-green-deep py-24 lg:py-32">
      <Container>
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <SectionHeading
              label={dict.label}
              title={dict.title}
              align="center"
              dark
            />
          </Reveal>

          <Reveal delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="mt-12 space-y-5"
              noValidate
            >
              {/* Honeypot */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    {dict.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={dict.namePlaceholder}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    {dict.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={dict.emailPlaceholder}
                    className={inputBase}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-phone" className="sr-only">
                  {dict.phone}
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder={dict.phonePlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  {dict.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder={dict.messagePlaceholder}
                  className={`${inputBase} resize-none`}
                />
              </div>

              <div className="flex flex-col items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-gold px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.15em] text-charcoal transition-colors hover:bg-sand disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? dict.sending : dict.send}
                </button>

                {status === "success" && (
                  <p className="text-center text-sm text-cream/80">
                    {dict.success}
                  </p>
                )}

                {status === "error" && (
                  <p className="text-center text-sm text-red-300">
                    {dict.error}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
