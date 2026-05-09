import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getInquiryById } from "@/features/inquiries/queries";
import { formatDate } from "@/lib/utils";
import {
  INQUIRY_TYPE_LABELS,
  INQUIRY_STATUS_COLORS,
  INQUIRY_PRIORITY_COLORS,
} from "@/lib/constants";
import { InquiryStatusSelect } from "./status-select";
import { InquiryNotes } from "./notes";

export default async function InquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const inquiry = await getInquiryById(id);

  if (!inquiry) {
    notFound();
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/dashboard/inquiries">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Inquiries
        </Link>
      </Button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">{inquiry.name}</h1>
        <p className="text-muted-foreground">{inquiry.email}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Company</span>
              <span>{inquiry.company ?? "Not provided"}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Type</span>
              <span>
                {INQUIRY_TYPE_LABELS[inquiry.type as keyof typeof INQUIRY_TYPE_LABELS] ?? inquiry.type}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Priority</span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  INQUIRY_PRIORITY_COLORS[inquiry.priority] ??
                  "bg-zinc-100 text-zinc-600"
                }`}
              >
                {inquiry.priority}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span>{formatDate(inquiry.createdAt)}</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Status</span>
              <InquiryStatusSelect
                inquiryId={inquiry.id}
                currentStatus={inquiry.status}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Interested In</CardTitle>
          </CardHeader>
          <CardContent>
            {inquiry.apps.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {inquiry.apps.map((ia) => (
                  <Link
                    key={ia.appId}
                    href={`/products/${ia.app.slug}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    {ia.app.name}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No specific product mentioned.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Message</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
            {inquiry.message}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Internal Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <InquiryNotes inquiryId={inquiry.id} initialNotes={inquiry.notes} />
        </CardContent>
      </Card>
    </div>
  );
}
