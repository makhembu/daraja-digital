import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS } from "@/lib/constants";
import type { AppStatus } from "@/features/apps/types";

interface StatusBadgeProps {
  status: AppStatus | string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const label = {
    live: "Live",
    beta: "Beta",
    "in-dev": "In Dev",
  }[status] ?? status;

  return (
    <Badge
      variant="outline"
      className={STATUS_COLORS[status] ?? "bg-zinc-100 text-zinc-600"}
    >
      {label}
    </Badge>
  );
}
