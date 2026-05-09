import { db } from "@/lib/db";
import { getLicenseStatus } from "@/lib/license";
import { SettingsForm } from "./settings-form";
import { LicenseActivationForm } from "@/components/shared/license-activation-form";
import { Badge } from "@/components/ui/badge";

export default async function SettingsPage() {
  const founder = await db.founder.findFirst();
  const license = await getLicenseStatus();

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your profile and site settings.
        </p>
      </div>

      <SettingsForm
        founder={
          founder ?? {
            id: "",
            name: "Daraja Digital",
            email: "founder@darajadigital.com",
            bio: null,
            avatarUrl: null,
            githubUrl: null,
            linkedinUrl: null,
            twitterUrl: null,
            siteTitle: "Daraja Digital",
            siteTagline: "Software Studio",
          }
        }
      />

      <div id="license" className="rounded-lg border p-6 space-y-3">
        <h2 className="text-lg font-semibold">License</h2>
        <p className="text-sm text-muted-foreground">
          Manage your Daraja Digital Boilerplate license
        </p>
        {license.valid ? (
          <div className="flex items-center gap-3">
            <Badge className="bg-green-100 text-green-800">
              {license.type?.toUpperCase()} LICENSE
            </Badge>
            <span className="text-sm text-muted-foreground">
              Activated — you&apos;re good to go.
            </span>
          </div>
        ) : (
          <LicenseActivationForm />
        )}
      </div>

      <div className="rounded-lg border p-6 space-y-3">
        <h2 className="text-lg font-semibold">Database</h2>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>
            <strong className="text-foreground">Provider:</strong> SQLite
            (local development)
          </p>
          <p>
            <strong className="text-foreground">File:</strong>{" "}
            <code className="bg-muted px-1.5 py-0.5 rounded">
              prisma/dev.db
            </code>
          </p>
          <p>
            For production, switch to Supabase PostgreSQL by updating{" "}
            <code className="bg-muted px-1.5 py-0.5 rounded">
              DATABASE_URL
            </code>{" "}
            and the Prisma provider.
          </p>
        </div>
      </div>
    </div>
  );
}
