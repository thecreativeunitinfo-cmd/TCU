import { z } from "zod";
import { services } from "@/content/services";
import { collaboratorRoles, availabilityOptions } from "@/content/roles";
import { siteConfig } from "@/content/site";

export const serviceTitles = services.map((s) => s.title);
export const roleTitles = collaboratorRoles.map((r) => r.title);
export const cityOptions = [
  ...siteConfig.contact.citiesServed,
  "Other",
] as const;

const phoneRegex = /^[+\d][\d\s()-]{7,18}$/;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone or WhatsApp number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(2, "Please select a service."),
  city: z.string().trim().min(2, "Please select a city."),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Tell us a little about your brand or project (at least 10 characters)."
    )
    .max(2000, "Message must be under 2,000 characters."),
  website: z.string().max(200).optional(),
  sourcePage: z.string().max(200).optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const registrationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone or WhatsApp number."),
  role: z
    .string()
    .trim()
    .refine((val) => roleTitles.includes(val), {
      message: "Please select a valid collaborator role.",
    }),
  city: z.string().trim().min(2, "Please select your base city."),
  portfolioUrl: z
    .string()
    .trim()
    .url(
      "Please share a valid URL (https://...) to your portfolio, reel, or profile."
    )
    .max(500, "URL is too long."),
  availability: z
    .string()
    .trim()
    .refine((val) => (availabilityOptions as readonly string[]).includes(val), {
      message: "Please select your availability.",
    }),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be under 1,000 characters.")
    .optional(),
  website: z.string().max(200).optional(),
  sourcePage: z.string().max(200).optional(),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
