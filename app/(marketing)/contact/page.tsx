import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { InquiryForm } from "@/components/shared/inquiry-form";
import { Card, CardContent } from "@/components/ui/card";
import { getSiteSettings } from "@/features/settings/queries";

export const metadata: Metadata = {
  title: "Get in Touch | Daraja Digital",
  description:
    "Enquire about a product, request a custom build, or ask about licensing. Daraja Digital responds within 24 hours.",
  openGraph: {
    title: "Contact Daraja Digital",
    description: "Tell us what you need to build.",
    url: "https://darajadigital.com/contact",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ app?: string }>;
}) {
  const [params, s] = await Promise.all([
    searchParams,
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-8 md:px-8">
      <PageHeader title={s.contactHeading} description={s.contactSubtext} />

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-6 md:p-8">
              <InquiryForm defaultApp={params.app} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold">{s.contactCard1Title}</h3>
              <p className="text-sm text-muted-foreground">{s.contactCard1Body}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold">{s.contactCard2Title}</h3>
              <div className="text-sm text-muted-foreground space-y-2 whitespace-pre-line">
                {s.contactCard2Body}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold">{s.contactCard3Title}</h3>
              <p className="text-sm text-muted-foreground">{s.contactCard3Body}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
