import Link from "next/link";
import { Package, Mail, Globe, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { INQUIRY_STATUS_COLORS, INQUIRY_TYPE_LABELS } from "@/lib/constants";

export default async function DashboardPage() {
  const [totalApps, liveApps, totalInquiries, newInquiries, recentInquiries] =
    await Promise.all([
      db.app.count(),
      db.app.count({ where: { status: "live" } }),
      db.inquiry.count(),
      db.inquiry.count({ where: { status: "new" } }),
      db.inquiry.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          apps: {
            include: {
              app: { select: { name: true } },
            },
          },
        },
      }),
    ]);

  const stats = [
    {
      title: "Total Apps",
      value: totalApps,
      icon: Package,
    },
    {
      title: "Live Apps",
      value: liveApps,
      icon: Globe,
    },
    {
      title: "Total Inquiries",
      value: totalInquiries,
      icon: Mail,
    },
    {
      title: "New Inquiries",
      value: newInquiries,
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your products and inquiries.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/dashboard/apps/new">
            <Plus className="mr-2 h-4 w-4" />
            Add App
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/inquiries">View Inquiries</Link>
        </Button>
      </div>

      {/* Recent Inquiries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Inquiries</CardTitle>
        </CardHeader>
        <CardContent>
          {recentInquiries.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell className="font-medium">
                      {inquiry.name}
                    </TableCell>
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
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Mail className="h-10 w-10 text-muted-foreground mb-3" />
              <h3 className="font-semibold">No inquiries yet</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Inquiries will appear here when visitors submit the contact form.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
