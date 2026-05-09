import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllInquiries } from "@/features/inquiries/queries";
import { formatDate } from "@/lib/utils";
import {
  INQUIRY_STATUS_COLORS,
  INQUIRY_PRIORITY_COLORS,
  INQUIRY_TYPE_LABELS,
} from "@/lib/constants";

export default async function DashboardInquiriesPage() {
  const inquiries = await getAllInquiries();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inquiries</h1>
        <p className="text-muted-foreground">
          View and manage all leads.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          {inquiries.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell className="font-medium">
                      {inquiry.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {inquiry.email}
                    </TableCell>
                    <TableCell>{inquiry.company ?? "—"}</TableCell>
                    <TableCell>
                      {INQUIRY_TYPE_LABELS[inquiry.type as keyof typeof INQUIRY_TYPE_LABELS] ?? inquiry.type}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          INQUIRY_STATUS_COLORS[inquiry.status] ??
                          "bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        {inquiry.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          INQUIRY_PRIORITY_COLORS[inquiry.priority] ??
                          "bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        {inquiry.priority}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(inquiry.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/dashboard/inquiries/${inquiry.id}`}>
                          View
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Mail className="h-10 w-10 text-muted-foreground mb-3" />
              <h3 className="font-semibold">No inquiries yet</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Inquiries will appear here when visitors submit the contact
                form.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
