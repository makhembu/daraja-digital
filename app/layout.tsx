import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { DemoBanner } from "@/components/shared/demo-banner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Daraja Digital — Software Studio",
    template: "%s | Daraja Digital",
  },
  description:
    "Daraja Digital is a software studio building CRM systems, SaaS tools, media apps, and custom software for businesses across East Africa and beyond. Software engineered to last.",
  keywords: [
    "software studio nairobi",
    "custom software development kenya",
    "saas development",
    "crm software",
    "daraja digital",
  ],
  openGraph: {
    title: "Daraja Digital — Software Studio",
    description:
      "We build the bridge between your business and the software it needs.",
    url: "https://darajadigital.com",
    siteName: "Daraja Digital",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daraja Digital — Software Studio",
    description:
      "We build the bridge between your business and the software it needs.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <DemoBanner />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
