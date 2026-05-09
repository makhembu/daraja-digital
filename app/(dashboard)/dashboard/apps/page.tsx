import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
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
import { StatusBadge } from "@/components/shared/status-badge";
import { CategoryBadge } from "@/components/shared/category-badge";
import { getAllApps } from "@/features/apps/queries";
import { formatPrice } from "@/lib/utils";
import { DeleteAppButton } from "./delete-app-button";

export default async function DashboardAppsPage() {
  const apps = await getAllApps();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Apps</h1>
          <p className="text-muted-foreground">
            Manage your software products.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/apps/new">
            <Plus className="mr-2 h-4 w-4" />
            New App
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {apps.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Purchase Type</TableHead>
                  <TableHead className="w-[100px]" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {apps.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.name}</TableCell>
                    <TableCell>
                      <CategoryBadge category={app.category} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={app.status} />
                    </TableCell>
                    <TableCell>
                      {app.price ? formatPrice(app.price) : "—"}
                    </TableCell>
                    <TableCell className="capitalize">
                      {app.purchaseType}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/dashboard/apps/${app.id}`}>
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </Button>
                        <DeleteAppButton appId={app.id} appName={app.name} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Plus className="h-10 w-10 text-muted-foreground mb-3" />
              <h3 className="font-semibold">No apps yet</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Add your first software product to get started.
              </p>
              <Button asChild className="mt-4">
                <Link href="/dashboard/apps/new">Add App</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
