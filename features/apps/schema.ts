import { z } from "zod";

export const AppSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Lowercase, numbers, hyphens only"),
  tagline: z.string().min(10, "Tagline must be at least 10 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  category: z.enum(["saas", "crm", "media", "portfolio", "tool"]),
  techStack: z.string(),
  status: z.enum(["live", "beta", "in-dev"]),
  price: z.number().nullable(),
  purchaseType: z.enum(["one-time", "license", "enquiry"]),
  demoUrl: z.string().url().nullable().or(z.literal("")),
  sourceUrl: z.string().url().nullable().or(z.literal("")),
  images: z.string(),
  featured: z.boolean(),
  features: z.string(),
});

export const InquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Valid email required"),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  type: z.enum(["general", "purchase", "custom", "demo"]),
  appIds: z.array(z.string()).optional(),
  website: z.string().optional(), // honeypot
});
