import { siteConfig } from "./site-config";
import type { ContactFormData } from "./validations";

export async function sendContactEmail(data: ContactFormData): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log("--- Contact form submission (dev mode, no RESEND_API_KEY) ---");
    console.log("Name:", data.name);
    console.log("Email:", data.email);
    console.log("Phone:", data.phone || "(not provided)");
    console.log("Message:", data.message);
    console.log("---");
    return true;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: `${siteConfig.fullName} Website <${siteConfig.contact.fromEmail}>`,
    to: [siteConfig.contact.toEmail],
    replyTo: data.email,
    subject: `Nuevo mensaje de contacto — ${data.name}`,
    text: [
      `Nombre: ${data.name}`,
      `Correo: ${data.email}`,
      data.phone ? `Teléfono: ${data.phone}` : null,
      `\nMensaje:\n${data.message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return false;
  }

  return true;
}
