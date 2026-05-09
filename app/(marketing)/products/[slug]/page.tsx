import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/shared/status-badge";
import { CategoryBadge } from "@/components/shared/category-badge";
import { AppCard } from "@/components/shared/app-card";
import { getAppBySlug, getSimilarApps } from "@/features/apps/queries";
import { formatPrice, serializeJsonField } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = await getAppBySlug(slug);

  if (!app) {
    return { title: "Product Not Found | Daraja Digital" };
  }

  const priceText = app.price ? `From $${app.price}` : "Enquire for pricing";

  return {
    title: `${app.name} — ${app.tagline} | Daraja Digital`,
    description: `${app.description.slice(0, 155)}...`,
    keywords: [
      app.name.toLowerCase(),
      ...app.techStack.map((t) => t.toLowerCase()),
      app.category,
      "daraja digital",
      "software",
    ],
    openGraph: {
      title: `${app.name} by Daraja Digital`,
      description: `${app.tagline}. ${priceText}.`,
      url: `https://darajadigital.com/products/${app.slug}`,
      siteName: "Daraja Digital",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  const { getAllApps } = await import("@/features/apps/queries");
  const apps = await getAllApps();
  return apps.map((app) => ({ slug: app.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const app = await getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const similarApps = await getSimilarApps(app);

  const ctaLabel = {
    "one-time": `Buy — ${formatPrice(app.price)}`,
    license: "Get License",
    enquiry: "Enquire",
  }[app.purchaseType];

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-8 md:px-8">
      {/* Back link */}
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Hero */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CategoryBadge category={app.category} />
              <StatusBadge status={app.status} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              {app.name}
            </h1>
            <p className="text-lg text-muted-foreground">{app.tagline}</p>
          </div>

          {/* Placeholder image */}
          <div className="aspect-video w-full rounded-lg bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center text-muted-foreground">
            <span className="text-sm">Product preview</span>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">About</h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              {app.description}
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Features</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {app.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {app.techStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="sticky top-20">
            <CardContent className="p-6 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-2xl font-bold">
                  {app.price ? formatPrice(app.price) : "Enquire for pricing"}
                </p>
                {app.purchaseType === "one-time" && app.price && (
                  <p className="text-sm text-muted-foreground">One-time payment</p>
                )}
                {app.purchaseType === "license" && (
                  <p className="text-sm text-muted-foreground">License-based</p>
                )}
              </div>

              <Separator />

              <div className="space-y-3">
                <Button asChild className="w-full">
                  <Link
                    href={`/contact?app=${app.slug}`}
                  >
                    {ctaLabel}
                  </Link>
                </Button>

                {app.demoUrl && (
                  <Button asChild variant="outline" className="w-full">
                    <a
                      href={app.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Demo
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>

              <Separator />

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Status</span>
                  <StatusBadge status={app.status} />
                </div>
                <div className="flex justify-between">
                  <span>Category</span>
                  <CategoryBadge category={app.category} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Similar Products */}
      {similarApps.length > 0 && (
        <section className="mt-16 border-t pt-12">
          <h2 className="text-2xl font-bold tracking-tight mb-6">
            Similar Products
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {similarApps.map((similarApp) => (
              <AppCard key={similarApp.id} app={similarApp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
