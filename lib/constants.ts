export const SITE_CONFIG = {
  name: "Daraja Digital",
  tagline: "Software. Engineered.",
  description:
    "Daraja Digital is a software studio building CRM systems, SaaS tools, media apps, and custom software for businesses across East Africa and beyond.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og-image.png",
  founderEmail: "founder@darajadigital.com",
  location: "Nairobi, East Africa",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const DASHBOARD_NAV = [
  { label: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Content", href: "/dashboard/content", icon: "FileText" },
  { label: "Apps", href: "/dashboard/apps", icon: "Package" },
  { label: "Inquiries", href: "/dashboard/inquiries", icon: "Mail" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
] as const;

export const APP_CATEGORIES = [
  { value: "all", label: "All" },
  { value: "saas", label: "SaaS" },
  { value: "crm", label: "CRM" },
  { value: "media", label: "Media" },
  { value: "portfolio", label: "Portfolio" },
  { value: "tool", label: "Tool" },
] as const;

export const APP_STATUSES = [
  { value: "live", label: "Live" },
  { value: "beta", label: "Beta" },
  { value: "in-dev", label: "In Development" },
] as const;

export const PURCHASE_TYPES = [
  { value: "one-time", label: "One-time Purchase" },
  { value: "license", label: "License" },
  { value: "enquiry", label: "Enquiry Only" },
] as const;

export const INQUIRY_TYPES = [
  { value: "general", label: "General Enquiry" },
  { value: "purchase", label: "Purchase Intent" },
  { value: "custom", label: "Custom Build Request" },
  { value: "demo", label: "Demo Request" },
] as const;

export const INQUIRY_TYPE_LABELS: Record<string, string> = {
  general: "General Enquiry",
  purchase: "Purchase Intent",
  custom: "Custom Build Request",
  demo: "Demo Request",
};

export const INQUIRY_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
] as const;

export const INQUIRY_PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
] as const;

export const STATUS_COLORS: Record<string, string> = {
  live: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  beta: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  "in-dev": "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

export const CATEGORY_COLORS: Record<string, string> = {
  saas: "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-300",
  crm: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  media: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
  portfolio:
    "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  tool: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
};

export const INQUIRY_STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  contacted:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  converted:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  closed: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

export const INQUIRY_PRIORITY_COLORS: Record<string, string> = {
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  normal: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  low: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

export const CTA_LABELS: Record<string, string> = {
  "one-time": "Buy Now",
  license: "Get License",
  enquiry: "Enquire",
};
