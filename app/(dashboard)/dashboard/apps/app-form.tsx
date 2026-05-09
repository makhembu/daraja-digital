"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { APP_CATEGORIES, APP_STATUSES, PURCHASE_TYPES } from "@/lib/constants";
import { slugify } from "@/lib/utils";
import type { App } from "@/features/apps/types";
import { createApp, updateApp } from "@/features/apps/actions";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Lowercase, numbers, hyphens only"),
  tagline: z.string().min(10),
  description: z.string().min(20),
  category: z.enum(["saas", "crm", "media", "portfolio", "tool"]),
  status: z.enum(["live", "beta", "in-dev"]),
  purchaseType: z.enum(["one-time", "license", "enquiry"]),
  price: z.string().optional(),
  demoUrl: z.string().optional(),
  techStack: z.string(),
  features: z.string(),
  featured: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

interface AppFormProps {
  app?: App;
}

export function AppForm({ app }: AppFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: app?.name ?? "",
      slug: app?.slug ?? "",
      tagline: app?.tagline ?? "",
      description: app?.description ?? "",
      category: app?.category ?? "tool",
      status: app?.status ?? "in-dev",
      purchaseType: app?.purchaseType ?? "enquiry",
      price: app?.price?.toString() ?? "",
      demoUrl: app?.demoUrl ?? "",
      techStack: app?.techStack.join(", ") ?? "",
      features: app?.features.join("\n") ?? "",
      featured: app?.featured ?? false,
    },
  });

  const nameValue = form.watch("name");

  function handleNameChange(value: string) {
    form.setValue("name", value);
    if (!app) {
      form.setValue("slug", slugify(value));
    }
  }

  async function onSubmit(values: FormValues) {
    setError(null);

    const input: Record<string, unknown> = {
      ...values,
      price: values.price ? parseFloat(values.price) : null,
      demoUrl: values.demoUrl || null,
      sourceUrl: null,
      images: "[]",
      techStack: JSON.stringify(
        values.techStack
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      ),
      features: JSON.stringify(
        values.features
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      ),
    };

    const result = app
      ? await updateApp(app.id, input)
      : await createApp(input);

    if (result.success) {
      router.push("/dashboard/apps");
      router.refresh();
    } else {
      setError(result.error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name *</FormLabel>
              <FormControl>
                <Input
                  placeholder="App name"
                  {...field}
                  onChange={(e) => handleNameChange(e.target.value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug *</FormLabel>
              <FormControl>
                <Input placeholder="app-slug" {...field} />
              </FormControl>
              {app && (
                <FormDescription>
                  Changing the slug will break existing links.
                </FormDescription>
              )}
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tagline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tagline *</FormLabel>
              <FormControl>
                <Input placeholder="Short description for cards" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Full description..."
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {APP_CATEGORIES.filter((c) => c.value !== "all").map(
                      (cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {APP_STATUSES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="purchaseType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Purchase Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PURCHASE_TYPES.map((pt) => (
                      <SelectItem key={pt.value} value={pt.value}>
                        {pt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price (USD)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Leave empty for enquiry-only"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="demoUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Demo URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="techStack"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tech Stack</FormLabel>
              <FormControl>
                <Input placeholder="Next.js, Prisma, Tailwind" {...field} />
              </FormControl>
              <FormDescription>Comma-separated</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="features"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Features</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="One feature per line"
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>One feature per line</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="featured"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2 space-y-0">
              <FormControl>
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  className="h-4 w-4 rounded border-input"
                />
              </FormControl>
              <FormLabel className="!mt-0">Featured on homepage</FormLabel>
            </FormItem>
          )}
        />

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting
              ? "Saving..."
              : app
              ? "Update App"
              : "Create App"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/apps")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
