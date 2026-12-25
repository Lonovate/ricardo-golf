import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional().default(""),
  message: z.string().min(1).max(2000),
  _honey: z.string().max(0).optional().default(""),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
