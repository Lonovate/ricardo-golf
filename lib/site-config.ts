export const siteConfig = {
  name: "RV Golf",
  fullName: "Ricardo Velázquez Golf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rvgolf.com",
  locales: ["es", "en"] as const,
  defaultLocale: "es" as const,
  social: {
    instagram: "unpocodegolfpr",
    instagramUrl: "https://www.instagram.com/unpocodegolfpr",
    instagramEmbedUrl:
      "https://www.instagram.com/unpocodegolfpr/embed",
  },
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  calendlyEvents: {
    adultos30: process.env.NEXT_PUBLIC_CALENDLY_ADULTOS_30 ?? "",
    adultos60: process.env.NEXT_PUBLIC_CALENDLY_ADULTOS_60 ?? "",
    ninos30: process.env.NEXT_PUBLIC_CALENDLY_NINOS_30 ?? "",
    ninos60: process.env.NEXT_PUBLIC_CALENDLY_NINOS_60 ?? "",
  },
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+17874849124",
  contact: {
    toEmail: process.env.CONTACT_TO_EMAIL ?? "TODO:email@example.com",
    fromEmail: process.env.CONTACT_FROM_EMAIL ?? "noreply@rvgolf.com",
  },
  nav: [
    { key: "home", href: "#inicio" },
    { key: "history", href: "#historia" },
    { key: "programs", href: "#programas" },
    { key: "video", href: "#video" },
    { key: "gallery", href: "#galeria" },
    { key: "credentials", href: "#credenciales" },
    { key: "contact", href: "#contacto" },
  ],
  credit: {
    text: "Lonovate",
    url: "https://lonovate.com",
  },
} as const;

export type Locale = (typeof siteConfig.locales)[number];
