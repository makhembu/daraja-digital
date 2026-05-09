import Link from "next/link";
import { ArrowRight, Code2, Globe, Shield, Zap, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppCard } from "@/components/shared/app-card";
import { getFeaturedApps } from "@/features/apps/queries";
import { getSiteSettings, parsePhilosophy } from "@/features/settings/queries";

const categoryIcons: Record<string, React.ReactNode> = {
  "CRM Systems": <Shield className="h-5 w-5" />,
  "SaaS Tools": <Zap className="h-5 w-5" />,
  "Media Apps": <Globe className="h-5 w-5" />,
  "Developer Tools": <Code2 className="h-5 w-5" />,
  "School Portals": <GraduationCap className="h-5 w-5" />,
  "Custom Builds": <ArrowRight className="h-5 w-5" />,
};

export default async function HomePage() {
  const [featuredApps, s] = await Promise.all([
    getFeaturedApps(),
    getSiteSettings(),
  ]);

  const categories = [
    { title: "CRM Systems", desc: "Client relationship management that doesn't cost more than your rent." },
    { title: "SaaS Tools", desc: "Multi-tenant platforms ready for billing, auth, and growth." },
    { title: "Media Apps", desc: "Streaming portals, media libraries, content platforms." },
    { title: "Developer Tools", desc: "Portfolios, boilerplates, admin dashboards — ship faster." },
    { title: "School Portals", desc: "Management systems built for real education workflows." },
    { title: "Custom Builds", desc: "Got a system in mind? Let's build it." },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-screen-xl px-4 py-20 md:py-32 md:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              {s.heroHeading}
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
              {s.heroSubtext}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/products">{s.heroCtaPrimary}</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/contact">
                  {s.heroCtaSecondary}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              {s.heroSocialProof}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-t bg-muted/50">
        <div className="mx-auto max-w-screen-xl px-4 py-16 md:py-24 md:px-8">
          <div className="mb-10 space-y-2">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {s.featuredHeading}
            </h2>
            <p className="text-muted-foreground">{s.featuredSubtext}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mx-auto max-w-screen-xl px-4 py-16 md:py-24 md:px-8">
          <div className="mb-10 space-y-2">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {s.categoriesHeading}
            </h2>
            <p className="text-muted-foreground">{s.categoriesSubtext}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Card key={cat.title}>
                <CardContent className="p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {categoryIcons[cat.title] ?? <ArrowRight className="h-5 w-5" />}
                  </div>
                  <h3 className="font-semibold">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {cat.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section className="border-t bg-muted/50">
        <div className="mx-auto max-w-screen-xl px-4 py-16 md:py-24 md:px-8">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                {s.studioHeading}
              </h2>
              <p className="text-muted-foreground">{s.studioParagraph1}</p>
              <p className="text-muted-foreground">{s.studioParagraph2}</p>
              <Button asChild variant="outline">
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="rounded-lg border bg-background p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold text-primary">6</p>
                  <p className="text-sm text-muted-foreground">Products Built</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">3</p>
                  <p className="text-sm text-muted-foreground">Live Apps</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">5+</p>
                  <p className="text-sm text-muted-foreground">Tech Stacks</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">1</p>
                  <p className="text-sm text-muted-foreground">Nairobi Studio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-screen-xl px-4 py-16 md:py-24 md:px-8">
          <div className="rounded-lg border bg-primary text-primary-foreground p-10 md:p-16 text-center space-y-4">
            <h2 className="text-2xl font-bold md:text-4xl">{s.ctaHeading}</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto">
              {s.ctaSubtext}
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">{s.ctaButton}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
