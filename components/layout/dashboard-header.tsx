import Link from "next/link";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/toggle";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 md:px-8">
      <MobileSidebar />
      <div className="flex-1" />
      <ThemeToggle />
      <form
        action={async () => {
          "use server";
          const { signOut } = await import("@/features/auth/config");
          await signOut({ redirectTo: "/login" });
        }}
      >
        <Button variant="ghost" size="sm" type="submit" className="gap-2">
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </form>
    </header>
  );
}
