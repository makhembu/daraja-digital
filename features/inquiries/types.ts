export type InquiryType = "general" | "purchase" | "custom" | "demo";
export type InquiryStatus = "new" | "contacted" | "converted" | "closed";
export type InquiryPriority = "low" | "normal" | "high";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  type: InquiryType;
  status: InquiryStatus;
  priority: InquiryPriority;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  apps: InquiryApp[];
}

export interface InquiryApp {
  inquiryId: string;
  appId: string;
  app: {
    id: string;
    name: string;
    slug: string;
  };
}

export type CreateInquiryInput = {
  name: string;
  email: string;
  company?: string;
  message: string;
  type: InquiryType;
  appIds?: string[];
};
