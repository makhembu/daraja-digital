export type AppCategory = "saas" | "crm" | "media" | "portfolio" | "tool";
export type AppStatus = "live" | "beta" | "in-dev";
export type PurchaseType = "one-time" | "license" | "enquiry";

export interface App {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: AppCategory;
  techStack: string[];
  status: AppStatus;
  price: number | null;
  purchaseType: PurchaseType;
  demoUrl: string | null;
  sourceUrl: string | null;
  images: string[];
  featured: boolean;
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type AppCard = Pick<
  App,
  | "id"
  | "name"
  | "slug"
  | "tagline"
  | "category"
  | "status"
  | "price"
  | "purchaseType"
  | "featured"
  | "techStack"
>;

export type CreateAppInput = Omit<App, "id" | "createdAt" | "updatedAt">;
export type UpdateAppInput = Partial<CreateAppInput> & { id: string };
