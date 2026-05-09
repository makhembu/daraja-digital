import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-24 text-center md:px-8">
      <h2 className="text-2xl font-bold">Product not found</h2>
      <p className="text-muted-foreground mt-2 max-w-md mx-auto">
        The product you&apos;re looking for doesn&apos;t exist or may have been
        removed.
      </p>
      <Button asChild className="mt-6">
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>
    </div>
  );
}
