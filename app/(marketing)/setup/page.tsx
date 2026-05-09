import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = {
  title: "Developer Setup | Daraja Digital",
  description:
    "Local development setup guide for Daraja Digital. Get running in under 5 minutes with one command.",
  robots: { index: false, follow: false },
};

export default function SetupPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-8 md:px-8">
      <PageHeader
        title="Local Development Setup"
        description="Get Daraja Digital running locally in under 5 minutes."
      />

      <div className="max-w-3xl space-y-10">
        {/* Prerequisites */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Prerequisites</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Node.js 18 or higher</li>
            <li>npm (comes with Node.js)</li>
            <li>Git</li>
          </ul>
        </section>

        {/* Quick Start */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Quick Start</h2>
          <p className="text-muted-foreground">
            Clone the repository and run the setup script:
          </p>
          <pre className="rounded-lg bg-muted p-4 overflow-x-auto text-sm">
            <code>
{`git clone https://github.com/your-org/daraja-digital.git
cd daraja-digital
bash scripts/setup.sh`}
            </code>
          </pre>
          <p className="text-muted-foreground">
            Then open{" "}
            <a
              href="http://localhost:3000"
              className="text-primary underline"
            >
              http://localhost:3000
            </a>
          </p>
        </section>

        {/* What the script does */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">What the Setup Script Does</h2>
          <ol className="list-decimal list-inside text-muted-foreground space-y-2">
            <li>Checks Node.js version (18+ required)</li>
            <li>Creates <code className="bg-muted px-1.5 py-0.5 rounded text-sm">.env.local</code> from <code className="bg-muted px-1.5 py-0.5 rounded text-sm">.env.example</code></li>
            <li>Installs all dependencies</li>
            <li>Generates the Prisma client</li>
            <li>Pushes the schema to SQLite</li>
            <li>Seeds the database with 6 apps, 1 founder, and sample inquiries</li>
          </ol>
        </section>

        {/* Environment Variables */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Environment Variables</h2>
          <p className="text-muted-foreground">
            Copy <code className="bg-muted px-1.5 py-0.5 rounded text-sm">.env.example</code> to <code className="bg-muted px-1.5 py-0.5 rounded text-sm">.env.local</code> and configure:
          </p>
          <pre className="rounded-lg bg-muted p-4 overflow-x-auto text-sm">
            <code>
{`# DATABASE
DATABASE_URL="file:./prisma/dev.db"

# AUTH (NextAuth)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# Founder credentials
FOUNDER_EMAIL="founder@darajadigital.com"
FOUNDER_PASSWORD="daraja2024"

# SITE CONFIG
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_NAME="Daraja Digital"`}
            </code>
          </pre>
        </section>

        {/* Database */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Database</h2>
          <p className="text-muted-foreground">
            Local development uses SQLite. The database file is created at{" "}
            <code className="bg-muted px-1.5 py-0.5 rounded text-sm">prisma/dev.db</code>.
          </p>
          <pre className="rounded-lg bg-muted p-4 overflow-x-auto text-sm">
            <code>
{`# View your data visually
npx prisma studio

# Reset and reseed
npx prisma db push --force-reset
npx prisma db seed

# Generate client after schema changes
npx prisma generate`}
            </code>
          </pre>
        </section>

        {/* Production Migration */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Production (Supabase)</h2>
          <p className="text-muted-foreground">
            When ready to deploy, switch to Supabase PostgreSQL:
          </p>
          <ol className="list-decimal list-inside text-muted-foreground space-y-2">
            <li>Create a Supabase project at supabase.com</li>
            <li>Copy your connection string</li>
            <li>Update <code className="bg-muted px-1.5 py-0.5 rounded text-sm">.env.local</code> with the PostgreSQL URL</li>
            <li>Update <code className="bg-muted px-1.5 py-0.5 rounded text-sm">prisma/schema.prisma</code> provider to <code className="bg-muted px-1.5 py-0.5 rounded text-sm">&quot;postgresql&quot;</code></li>
            <li>Run <code className="bg-muted px-1.5 py-0.5 rounded text-sm">npx prisma migrate deploy</code></li>
          </ol>
        </section>

        {/* Dashboard Login */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Dashboard Login</h2>
          <pre className="rounded-lg bg-muted p-4 overflow-x-auto text-sm">
            <code>
{`URL:      http://localhost:3000/dashboard
Email:    founder@darajadigital.com
Password: daraja2024`}
            </code>
          </pre>
          <p className="text-sm text-muted-foreground">
            Change these in <code className="bg-muted px-1.5 py-0.5 rounded">.env.local</code> before deploying.
          </p>
        </section>

        {/* Useful Commands */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Useful Commands</h2>
          <pre className="rounded-lg bg-muted p-4 overflow-x-auto text-sm">
            <code>
{`npm run dev          # Start development server
npm run build        # Production build
npm run start        # Run production build locally
npm run lint         # ESLint check
npm run type-check   # TypeScript check

npx prisma studio    # Visual DB browser (localhost:5555)
npx prisma db seed   # Seed database
npx prisma db push   # Sync schema to DB`}
            </code>
          </pre>
        </section>
      </div>
    </div>
  );
}
