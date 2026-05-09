import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { getLicenseStatus } from "@/lib/license";
import { LicenseBanner } from "@/components/shared/license-banner";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const license = await getLicenseStatus();

  return (
    <div className="min-h-screen">
      <DashboardSidebar />
      <div className="md:ml-64">
        <DashboardHeader />
        <main className="p-4 md:p-8">
          <LicenseBanner licenseValid={license.valid} licenseType={license.type} />
          {children}
        </main>
      </div>
    </div>
  );
}
