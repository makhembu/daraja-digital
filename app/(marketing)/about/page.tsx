import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { getAllApps } from "@/features/apps/queries";
import { getSiteSettings, parsePhilosophy, parseTechStack } from "@/features/settings/queries";

export const metadata: Metadata = {
  title: "About | Daraja Digital",
  description:
    "Daraja Digital is a software studio founded in Nairobi, Kenya. We build real systems for real businesses — CRM tools, SaaS platforms, media apps, and more.",
  openGraph: {
    title: "About Daraja Digital",
    description: "One studio. Multiple products. Built with care.",
    url: "https://darajadigital.com/about",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function AboutPage() {
  const [apps, s] = await Promise.all([getAllApps(), getSiteSettings()]);
  const philosophy = parsePhilosophy(s.aboutPhilosophy);
  const techStacks = parseTechStack(s.aboutTechStack);

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-8 md:px-8">
      <PageHeader title={s.aboutHeading} description={s.aboutSubtext} />

      <div className="grid gap-12 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          {/* Story */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              {s.aboutStoryHeading}
            </h2>
            <p className="text-muted-foreground text-lg">{s.aboutStoryBody1}</p>
            <p className="text-muted-foreground">{s.aboutStoryBody2}</p>
          </section>

          {/* Philosophy */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              {s.aboutPhilosophyHeading}
            </h2>
            <div className="space-y-3 text-muted-foreground">
              {philosophy.map((item, i) => (
                <p key={i}>
                  <strong className="text-foreground">{item.title}</strong>{" "}
                  {item.body}
                </p>
              ))}
            </div>
          </section>

          {/* Products */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Products We&apos;ve Built
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {apps.map((app) => (
                <Link key={app.id} href={`/products/${app.slug}`}>
                  <Card className="hover:border-primary/50 transition-colors h-full">
                    <CardContent className="p-4">
                      <h3 className="font-semibold">{app.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {app.tagline}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                DD
              </div>
              <div>
                <h3 className="font-semibold text-lg">Daraja Digital</h3>
                <p className="text-sm text-muted-foreground">Software Studio</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Building software products that solve real problems. Based in
                Nairobi, shipping globally.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {techStacks.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold">{s.aboutCtaHeading}</h3>
              <p className="text-sm text-primary-foreground/80">{s.aboutCtaBody}</p>
              <Button asChild variant="secondary" size="sm">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
