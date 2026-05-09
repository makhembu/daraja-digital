"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  bio: z.string().optional(),
  avatarUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  twitterUrl: z.string().optional(),
  siteTitle: z.string().min(2),
  siteTagline: z.string().min(2),
});

type FormValues = z.infer<typeof formSchema>;

interface SettingsFormProps {
  founder: {
    id: string;
    name: string;
    email: string;
    bio: string | null;
    avatarUrl: string | null;
    githubUrl: string | null;
    linkedinUrl: string | null;
    twitterUrl: string | null;
    siteTitle: string;
    siteTagline: string;
  };
}

export function SettingsForm({ founder }: SettingsFormProps) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: founder.name,
      email: founder.email,
      bio: founder.bio ?? "",
      avatarUrl: founder.avatarUrl ?? "",
      githubUrl: founder.githubUrl ?? "",
      linkedinUrl: founder.linkedinUrl ?? "",
      twitterUrl: founder.twitterUrl ?? "",
      siteTitle: founder.siteTitle,
      siteTagline: founder.siteTagline,
    },
  });

  async function onSubmit(values: FormValues) {
    setSaved(false);

    if (founder.id) {
      await db.founder.update({
        where: { id: founder.id },
        data: {
          name: values.name,
          email: values.email,
          bio: values.bio || null,
          avatarUrl: values.avatarUrl || null,
          githubUrl: values.githubUrl || null,
          linkedinUrl: values.linkedinUrl || null,
          twitterUrl: values.twitterUrl || null,
          siteTitle: values.siteTitle,
          siteTagline: values.siteTagline,
        },
      });
    } else {
      await db.founder.create({
        data: {
          name: values.name,
          email: values.email,
          bio: values.bio || null,
          avatarUrl: values.avatarUrl || null,
          githubUrl: values.githubUrl || null,
          linkedinUrl: values.linkedinUrl || null,
          twitterUrl: values.twitterUrl || null,
          siteTitle: values.siteTitle,
          siteTagline: values.siteTagline,
        },
      });
    }

    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Founder Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Email
                      {isDemo && <span className="text-xs text-muted-foreground ml-2">(Read-only in demo)</span>}
                    </FormLabel>
                    <FormControl>
                      <Input {...field} disabled={isDemo} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="githubUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GitHub URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://github.com/..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="linkedinUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>LinkedIn URL</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://linkedin.com/in/..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="twitterUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Twitter URL</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://twitter.com/..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Site Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="siteTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Site Title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="siteTagline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Site Tagline</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Saving..." : "Save Settings"}
          </Button>
          {saved && (
            <span className="text-sm text-muted-foreground">Saved</span>
          )}
        </div>
      </form>
    </Form>
  );
}
