import { db } from "@/lib/db";
import { parseJsonField } from "@/lib/utils";
import type { SiteSettings, PhilosophyItem } from "./types";

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await db.siteSettings.upsert({
      where: { id: "default" },
      update: {},
      create: { id: "default" },
    });
    return settings;
  } catch (error) {
    console.error("Failed to fetch site settings:", error);
    return getDefaultSettings();
  }
}

export function parsePhilosophy(raw: string): PhilosophyItem[] {
  return parseJsonField<PhilosophyItem[]>(raw, []);
}

export function parseTechStack(raw: string): string[] {
  return parseJsonField<string[]>(raw, []);
}

function getDefaultSettings(): SiteSettings {
  return {
    id: "default",
    heroHeading: "We build the bridge.",
    heroSubtext: "Daraja Digital is a software studio building real systems for real businesses. CRM tools, media platforms, SaaS dashboards — engineered to last, priced for the people who need them.",
    heroSocialProof: "Built with Next.js · Deployed on Vercel · Used by founders",
    heroCtaPrimary: "View Our Products",
    heroCtaSecondary: "Get in Touch",
    featuredHeading: "Featured Products",
    featuredSubtext: "Real software for real problems.",
    categoriesHeading: "What We Build",
    categoriesSubtext: "Software across every category your business needs.",
    studioHeading: "Who We Are",
    studioParagraph1: "Daraja (dah-RAH-jah) means \"bridge\" in Swahili. That's exactly what we build — the connection between the software that exists and the software your business actually needs.",
    studioParagraph2: "We're a one-person studio based in Nairobi, building products that feel like they come from a team of ten. Every product ships production-ready, tested, and built to last.",
    ctaHeading: "Have a project in mind?",
    ctaSubtext: "Tell us what you need to build. We respond within 24 hours.",
    ctaButton: "Let's Build It",
    aboutHeading: "About Daraja Digital",
    aboutSubtext: "One studio. Multiple products. Built with care.",
    aboutStoryHeading: "Daraja (dah-RAH-jah) means \"bridge\" in Swahili.",
    aboutStoryBody1: "That's what we do. We bridge the gap between the software that exists and the software your business actually needs. Between expensive enterprise tools and nothing at all. Between the idea in your head and a working system in your hands.",
    aboutStoryBody2: "We're a one-person studio for now — but the products we ship are built like they come from a team of ten. Based in Nairobi, East Africa. Shipping globally.",
    aboutPhilosophyHeading: "How We Work",
    aboutPhilosophy: "[{\"title\":\"Real code, not templates.\",\"body\":\"Every product is built from scratch for its use case. No WordPress themes dressed up as SaaS platforms.\"},{\"title\":\"Production-ready.\",\"body\":\"Everything we ship includes auth, database, deployment configuration, and documentation. You get a system, not a demo.\"},{\"title\":\"Priced for the people who need it.\",\"body\":\"We build for the school administrator, the small business owner, the solo founder. Our prices reflect that.\"},{\"title\":\"Built to work in the real world.\",\"body\":\"Real internet speeds. Real devices. Real constraints. Our products work where your users are.\"}]",
    aboutTechStack: "[\"Next.js\",\"React\",\"TypeScript\",\"Prisma\",\"PostgreSQL\",\"Tailwind CSS\",\"Node.js\",\"Supabase\",\"Stripe\",\"NextAuth\"]",
    aboutCtaHeading: "Want to work together?",
    aboutCtaBody: "Tell us what you need to build.",
    contactHeading: "Tell us what you need to build.",
    contactSubtext: "Enquire about a product, request a custom build, or ask about licensing. We respond within 24 hours.",
    contactCard1Title: "Response Time",
    contactCard1Body: "We respond to every inquiry within 24 hours. For urgent requests, mention it in your message.",
    contactCard2Title: "What Happens Next",
    contactCard2Body: "1. We read your message\n2. We reply with questions or a proposal\n3. We scope the work together\n4. We build it",
    contactCard3Title: "Based in Nairobi",
    contactCard3Body: "Daraja Digital is based in Nairobi, East Africa. We work with clients across all time zones.",
    footerBlurb: "Daraja Digital — Swahili for \"bridge.\" That's what we build — the connection between your business and the software it needs.",
    footerLocation: "Based in Nairobi. Shipping globally.",
    footerGithubUrl: "https://github.com/daraja-digital",
    footerTwitterUrl: "https://twitter.com/daraja_digital",
    footerLinkedinUrl: "https://linkedin.com/company/daraja-digital",
    updatedAt: new Date(),
  };
}
