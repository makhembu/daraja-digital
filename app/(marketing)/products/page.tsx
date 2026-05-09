import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { getAllApps } from "@/features/apps/queries";
import { ProductsClient } from "./products-client";

export const metadata: Metadata = {
  title: "Products | Daraja Digital",
  description:
    "Browse software products built by Daraja Digital — CRM systems, SaaS tools, media apps, portfolio systems, and enterprise dashboards. Ready to use or enquire.",
  openGraph: {
    title: "Software Products — Daraja Digital",
    description:
      "Real software for real problems. Browse the full product catalogue.",
    url: "https://darajadigital.com/products",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function ProductsPage() {
  const apps = await getAllApps();

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-8 md:px-8">
      <PageHeader
        title="Our Software Products"
        description="Real systems. Real code. No templates dressed up as software. Browse, enquire, or reach out if you need something custom."
      />
      <ProductsClient apps={apps} />
    </div>
  );
}
