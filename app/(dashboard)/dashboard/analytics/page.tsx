import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function AnalyticsPage() {
  const [totalApps, liveApps, totalInquiries, newInquiries] =
    await Promise.all([
      db.app.count(),
      db.app.count({ where: { status: "live" } }),
      db.inquiry.count(),
      db.inquiry.count({ where: { status: "new" } }),
    ]);

  const appCounts = await db.app.groupBy({
    by: ["category"],
    _count: { id: true },
  });

  const inquiryCounts = await db.inquiry.groupBy({
    by: ["status"],
    _count: { id: true },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Product and inquiry insights.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Apps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalApps}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Live Apps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{liveApps}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInquiries}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              New Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{newInquiries}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Apps by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {appCounts.length > 0 ? (
              <div className="space-y-3">
                {appCounts.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm capitalize">{item.category}</span>
                    <span className="text-sm font-medium">
                      {item._count.id}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No data yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inquiries by Status</CardTitle>
          </CardHeader>
          <CardContent>
            {inquiryCounts.length > 0 ? (
              <div className="space-y-3">
                {inquiryCounts.map((item) => (
                  <div
                    key={item.status}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm capitalize">{item.status}</span>
                    <span className="text-sm font-medium">
                      {item._count.id}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No data yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground text-center">
            Connect an analytics provider (Vercel Analytics, Plausible, etc.) to
            see traffic data here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
