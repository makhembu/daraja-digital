import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const apps = [
  {
    name: "Shelflix",
    slug: "shelflix",
    tagline: "A private media streaming portal for your library",
    description:
      "Shelflix is a personal Netflix-style media portal. You built a media library — now give it a proper home. Your films, your shows, your rules. No subscriptions. No algorithms. Just your content, beautifully organised. Stream from your own server, manage users, and keep everything in your hands.",
    category: "media",
    techStack: ["React", "Node.js", "Supabase", "FFmpeg"],
    status: "live",
    price: null,
    purchaseType: "enquiry",
    demoUrl: "https://shelflix.demo.darajadigital.com",
    featured: true,
    features: [
      "Stream your own media library",
      "User authentication & roles",
      "Mobile-responsive player",
      "Admin upload panel",
      "Subtitle support",
      "Watch history & continue watching",
    ],
  },
  {
    name: "DarajaHub CRM",
    slug: "darajahub-crm",
    tagline: "A full-featured CRM built for small software businesses",
    description:
      "DarajaHub CRM is a lean, powerful client relationship system built for the way small teams actually work. Track leads, manage pipelines, log emails, and never lose a client thread again. No bloat. No per-seat pricing that breaks the bank.",
    category: "crm",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
    status: "beta",
    price: null,
    purchaseType: "license",
    featured: true,
    features: [
      "Contact & company management",
      "Pipeline tracking",
      "Email log",
      "Task system",
      "CSV import/export",
      "Dashboard analytics",
    ],
  },
  {
    name: "LinguistDesk",
    slug: "linguistdesk",
    tagline: "Management portal for language schools and tutors",
    description:
      "LinguistDesk is a full operations portal for language schools. Enrol students, schedule classes, track progress, and generate invoices — all from one place. Built for the school administrator still managing everything in spreadsheets.",
    category: "tool",
    techStack: ["Next.js", "Tailwind", "Prisma", "SQLite"],
    status: "in-dev",
    price: null,
    purchaseType: "enquiry",
    featured: false,
    features: [
      "Student enrollment system",
      "Class scheduling",
      "Tutor management",
      "Progress tracking",
      "Invoice generation",
    ],
  },
  {
    name: "ProfolioPro",
    slug: "profoliopro",
    tagline: "The developer portfolio system that gets you hired",
    description:
      "ProfolioPro is a production-ready portfolio system for developers who want callbacks, not silence. MDX blog, project showcase, skills section, contact form — everything a hiring manager needs to see, nothing they don't. One-click deploy to Vercel.",
    category: "portfolio",
    techStack: ["Next.js", "MDX", "Tailwind", "Vercel"],
    status: "live",
    price: 49,
    purchaseType: "one-time",
    demoUrl: "https://profolio.demo.darajadigital.com",
    featured: false,
    features: [
      "MDX blog support",
      "Project showcase",
      "Skills & stack section",
      "Contact form",
      "SEO optimised",
      "1-click Vercel deploy",
    ],
  },
  {
    name: "SaaSKit Starter",
    slug: "saaskit-starter",
    tagline: "Multi-tenant SaaS boilerplate — ship in days, not months",
    description:
      "SaaSKit Starter is a production-ready multi-tenant SaaS boilerplate. Stripe billing, email with Resend, role-based access, admin dashboard, onboarding flow — all wired up and ready. Stop rebuilding the same foundation for every SaaS idea.",
    category: "saas",
    techStack: ["Next.js", "Stripe", "Prisma", "NextAuth", "Resend"],
    status: "beta",
    price: 299,
    purchaseType: "license",
    featured: true,
    features: [
      "Multi-tenant architecture",
      "Stripe billing + webhooks",
      "Email with Resend",
      "Role-based access",
      "Admin dashboard",
      "Onboarding flow",
    ],
  },
  {
    name: "AdminForge",
    slug: "adminforge",
    tagline: "Build internal admin tools without starting from scratch",
    description:
      "AdminForge is a composable admin dashboard builder. Drag-and-drop table builder, form generator, role system, API connector — everything you need to ship internal tools fast. Built on Next.js and shadcn/ui.",
    category: "tool",
    techStack: ["Next.js", "shadcn/ui", "Prisma", "Tailwind"],
    status: "in-dev",
    price: null,
    purchaseType: "enquiry",
    featured: false,
    features: [
      "Drag-and-drop table builder",
      "Form generator",
      "Role + permission system",
      "API connector",
      "Export to JSON/CSV",
    ],
  },
];

async function main() {
  console.log("Seeding Daraja Digital database...");

  for (const app of apps) {
    await prisma.app.upsert({
      where: { slug: app.slug },
      update: {},
      create: {
        ...app,
        techStack: JSON.stringify(app.techStack),
        features: JSON.stringify(app.features),
        images: JSON.stringify([]),
      },
    });
  }

  await prisma.founder.upsert({
    where: { email: "founder@darajadigital.com" },
    update: {},
    create: {
      name: "Daraja Digital",
      email: "founder@darajadigital.com",
      bio: "Building software products that solve real problems.",
      siteTitle: "Daraja Digital",
      siteTagline: "Software. Engineered.",
    },
  });

  await prisma.founder.upsert({
    where: { email: "demo@darajadigital.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@darajadigital.com",
      bio: "This is a read-only demo account",
      siteTitle: "Demo Account",
      siteTagline: "Demo mode - read only",
    },
  });

  const shelflixApp = await prisma.app.findUnique({
    where: { slug: "shelflix" },
  });
  if (shelflixApp) {
    await prisma.inquiry.create({
      data: {
        name: "John Mwangi",
        email: "john@example.com",
        company: "Acme Corp",
        message:
          "We are interested in Shelflix for our internal media library. Can we schedule a demo?",
        type: "purchase",
        status: "new",
        priority: "high",
        apps: { create: [{ appId: shelflixApp.id }] },
      },
    });
  }

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });

  console.log("Database seeded successfully");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
