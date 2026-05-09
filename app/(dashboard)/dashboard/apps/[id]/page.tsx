import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { parseJsonField } from "@/lib/utils";
import { AppForm } from "../app-form";
import type { App } from "@/features/apps/types";

export default async function EditAppPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const raw = await db.app.findUnique({ where: { id } });

  if (!raw) {
    notFound();
  }

  const app: App = {
    ...raw,
    category: raw.category as App["category"],
    status: raw.status as App["status"],
    purchaseType: raw.purchaseType as App["purchaseType"],
    techStack: parseJsonField<string[]>(raw.techStack, []),
    features: parseJsonField<string[]>(raw.features, []),
    images: parseJsonField<string[]>(raw.images, []),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit App</h1>
        <p className="text-muted-foreground">
          Update {app.name}&apos;s details.
        </p>
      </div>
      <AppForm app={app} />
    </div>
  );
}
