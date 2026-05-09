import { Badge } from "@/components/ui/badge";
import { CATEGORY_COLORS } from "@/lib/constants";
import type { AppCategory } from "@/features/apps/types";

interface CategoryBadgeProps {
  category: AppCategory | string;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const label = {
    saas: "SaaS",
    crm: "CRM",
    media: "Media",
    portfolio: "Portfolio",
    tool: "Tool",
  }[category] ?? category;

  return (
    <Badge
      variant="outline"
      className={CATEGORY_COLORS[category] ?? "bg-zinc-100 text-zinc-600"}
    >
      {label}
    </Badge>
  );
}
