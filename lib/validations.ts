import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Enter your full name.")
    .max(80, "Name is too long."),
  email: z.string().email("Enter a valid email address."),
  subject: z
    .string()
    .min(3, "Give the message a short subject.")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message is too long."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
