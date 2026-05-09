import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { CategoryBadge } from "@/components/shared/category-badge";
import { formatPrice } from "@/lib/utils";
import type { App } from "@/features/apps/types";

interface AppCardProps {
  app: App;
}

export function AppCard({ app }: AppCardProps) {
  const visibleStack = app.techStack.slice(0, 4);
  const remaining = app.techStack.length - 4;

  return (
    <Link href={`/products/${app.slug}`}>
      <Card className="group h-full transition-colors hover:border-primary/50">
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-2">
            <CategoryBadge category={app.category} />
            <StatusBadge status={app.status} />
          </div>
          <div>
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
              {app.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {app.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visibleStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
            {remaining > 0 && (
              <Badge variant="outline" className="text-xs">
                +{remaining}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {app.purchaseType === "one-time" && app.price
                ? formatPrice(app.price)
                : app.purchaseType === "license" && app.price
                ? formatPrice(app.price)
                : "Enquire"}
            </span>
            <Button variant="ghost" size="sm" className="gap-1 text-sm">
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
