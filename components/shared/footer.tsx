import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { getSiteSettings } from "@/features/settings/queries";

export async function Footer() {
  const s = await getSiteSettings();

  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              {s.footerBlurb}
            </p>
            <p className="text-sm text-muted-foreground">
              {s.footerLocation}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Products</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/products"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                All Products
              </Link>
              <Link
                href="/products/shelflix"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Shelflix
              </Link>
              <Link
                href="/products/darajahub-crm"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                DarajaHub CRM
              </Link>
              <Link
                href="/products/saaskit-starter"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                SaaSKit Starter
              </Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Company</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/about"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/setup"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Setup Guide
              </Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Connect</h4>
            <nav className="flex flex-col gap-2">
              {s.footerGithubUrl && (
                <a
                  href={s.footerGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub
                </a>
              )}
              {s.footerTwitterUrl && (
                <a
                  href={s.footerTwitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Twitter
                </a>
              )}
              {s.footerLinkedinUrl && (
                <a
                  href={s.footerLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  LinkedIn
                </a>
              )}
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Daraja Digital. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
