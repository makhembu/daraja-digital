import { db } from "@/lib/db";
import { ContentEditorForm } from "./content-editor-form";

export default async function ContentEditorPage() {
  let settings = await db.siteSettings.findFirst();
  if (!settings) {
    settings = await db.siteSettings.create({ data: { id: "default" } });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Site Content</h1>
        <p className="text-muted-foreground">
          Edit all public page content. Changes reflect immediately.
        </p>
      </div>
      <ContentEditorForm settings={settings} />
    </div>
  );
}
