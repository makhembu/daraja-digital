"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { SiteSettingsSchema } from "@/features/settings/schema";
import { updateSiteSettings } from "@/features/settings/actions";
import type { SiteSettings } from "@/features/settings/types";
import { useState } from "react";

type FormValues = {
  heroHeading: string;
  heroSubtext: string;
  heroSocialProof: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  featuredHeading: string;
  featuredSubtext: string;
  categoriesHeading: string;
  categoriesSubtext: string;
  studioHeading: string;
  studioParagraph1: string;
  studioParagraph2: string;
  ctaHeading: string;
  ctaSubtext: string;
  ctaButton: string;
  aboutHeading: string;
  aboutSubtext: string;
  aboutStoryHeading: string;
  aboutStoryBody1: string;
  aboutStoryBody2: string;
  aboutPhilosophyHeading: string;
  aboutPhilosophy: string;
  aboutTechStack: string;
  aboutCtaHeading: string;
  aboutCtaBody: string;
  contactHeading: string;
  contactSubtext: string;
  contactCard1Title: string;
  contactCard1Body: string;
  contactCard2Title: string;
  contactCard2Body: string;
  contactCard3Title: string;
  contactCard3Body: string;
  footerBlurb: string;
  footerLocation: string;
  footerGithubUrl: string;
  footerTwitterUrl: string;
  footerLinkedinUrl: string;
};

export function ContentEditorForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(SiteSettingsSchema),
    defaultValues: {
      heroHeading: settings.heroHeading,
      heroSubtext: settings.heroSubtext,
      heroSocialProof: settings.heroSocialProof,
      heroCtaPrimary: settings.heroCtaPrimary,
      heroCtaSecondary: settings.heroCtaSecondary,
      featuredHeading: settings.featuredHeading,
      featuredSubtext: settings.featuredSubtext,
      categoriesHeading: settings.categoriesHeading,
      categoriesSubtext: settings.categoriesSubtext,
      studioHeading: settings.studioHeading,
      studioParagraph1: settings.studioParagraph1,
      studioParagraph2: settings.studioParagraph2,
      ctaHeading: settings.ctaHeading,
      ctaSubtext: settings.ctaSubtext,
      ctaButton: settings.ctaButton,
      aboutHeading: settings.aboutHeading,
      aboutSubtext: settings.aboutSubtext,
      aboutStoryHeading: settings.aboutStoryHeading,
      aboutStoryBody1: settings.aboutStoryBody1,
      aboutStoryBody2: settings.aboutStoryBody2,
      aboutPhilosophyHeading: settings.aboutPhilosophyHeading,
      aboutPhilosophy: settings.aboutPhilosophy,
      aboutTechStack: settings.aboutTechStack,
      aboutCtaHeading: settings.aboutCtaHeading,
      aboutCtaBody: settings.aboutCtaBody,
      contactHeading: settings.contactHeading,
      contactSubtext: settings.contactSubtext,
      contactCard1Title: settings.contactCard1Title,
      contactCard1Body: settings.contactCard1Body,
      contactCard2Title: settings.contactCard2Title,
      contactCard2Body: settings.contactCard2Body,
      contactCard3Title: settings.contactCard3Title,
      contactCard3Body: settings.contactCard3Body,
      footerBlurb: settings.footerBlurb,
      footerLocation: settings.footerLocation,
      footerGithubUrl: settings.footerGithubUrl,
      footerTwitterUrl: settings.footerTwitterUrl,
      footerLinkedinUrl: settings.footerLinkedinUrl,
    },
  });

  async function onSubmit(values: FormValues) {
    setSaved(false);
    const result = await updateSiteSettings(values);
    if (result.success) {
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Homepage Hero */}
        <Card>
          <CardHeader>
            <CardTitle>Homepage — Hero</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField control={form.control} name="heroHeading" render={({ field }) => (
              <FormItem>
                <FormLabel>Hero Heading</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="heroSubtext" render={({ field }) => (
              <FormItem>
                <FormLabel>Hero Subtext</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="heroCtaPrimary" render={({ field }) => (
                <FormItem>
                  <FormLabel>Primary CTA</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="heroCtaSecondary" render={({ field }) => (
                <FormItem>
                  <FormLabel>Secondary CTA</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="heroSocialProof" render={({ field }) => (
              <FormItem>
                <FormLabel>Social Proof Bar</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>

        {/* Homepage Featured */}
        <Card>
          <CardHeader>
            <CardTitle>Homepage — Featured Products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="featuredHeading" render={({ field }) => (
                <FormItem>
                  <FormLabel>Section Heading</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="featuredSubtext" render={({ field }) => (
                <FormItem>
                  <FormLabel>Section Subtext</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          </CardContent>
        </Card>

        {/* Homepage Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Homepage — Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="categoriesHeading" render={({ field }) => (
                <FormItem>
                  <FormLabel>Section Heading</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="categoriesSubtext" render={({ field }) => (
                <FormItem>
                  <FormLabel>Section Subtext</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          </CardContent>
        </Card>

        {/* Homepage Studio */}
        <Card>
          <CardHeader>
            <CardTitle>Homepage — Who We Are</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField control={form.control} name="studioHeading" render={({ field }) => (
              <FormItem>
                <FormLabel>Section Heading</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="studioParagraph1" render={({ field }) => (
              <FormItem>
                <FormLabel>Paragraph 1</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="studioParagraph2" render={({ field }) => (
              <FormItem>
                <FormLabel>Paragraph 2</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>

        {/* Homepage CTA */}
        <Card>
          <CardHeader>
            <CardTitle>Homepage — CTA Section</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField control={form.control} name="ctaHeading" render={({ field }) => (
              <FormItem>
                <FormLabel>CTA Heading</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="ctaSubtext" render={({ field }) => (
                <FormItem>
                  <FormLabel>CTA Subtext</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="ctaButton" render={({ field }) => (
                <FormItem>
                  <FormLabel>CTA Button</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          </CardContent>
        </Card>

        {/* About Page */}
        <Card>
          <CardHeader>
            <CardTitle>About Page</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="aboutHeading" render={({ field }) => (
                <FormItem>
                  <FormLabel>Page Heading</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="aboutSubtext" render={({ field }) => (
                <FormItem>
                  <FormLabel>Page Subtext</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="aboutStoryHeading" render={({ field }) => (
              <FormItem>
                <FormLabel>Story Heading</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="aboutStoryBody1" render={({ field }) => (
              <FormItem>
                <FormLabel>Story Body 1</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="aboutStoryBody2" render={({ field }) => (
              <FormItem>
                <FormLabel>Story Body 2</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="aboutPhilosophyHeading" render={({ field }) => (
              <FormItem>
                <FormLabel>Philosophy Heading</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="aboutPhilosophy" render={({ field }) => (
              <FormItem>
                <FormLabel>Philosophy Items (JSON)</FormLabel>
                <FormControl>
                  <Textarea className="min-h-[120px] font-mono text-sm" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="aboutTechStack" render={({ field }) => (
              <FormItem>
                <FormLabel>Tech Stack (JSON array)</FormLabel>
                <FormControl>
                  <Textarea className="min-h-[60px] font-mono text-sm" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="aboutCtaHeading" render={({ field }) => (
                <FormItem>
                  <FormLabel>Sidebar CTA Heading</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="aboutCtaBody" render={({ field }) => (
                <FormItem>
                  <FormLabel>Sidebar CTA Body</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          </CardContent>
        </Card>

        {/* Contact Page */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Page</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="contactHeading" render={({ field }) => (
                <FormItem>
                  <FormLabel>Page Heading</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="contactSubtext" render={({ field }) => (
                <FormItem>
                  <FormLabel>Page Subtext</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="contactCard1Title" render={({ field }) => (
                <FormItem>
                  <FormLabel>Card 1 Title</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="contactCard1Body" render={({ field }) => (
                <FormItem>
                  <FormLabel>Card 1 Body</FormLabel>
                  <FormControl><Textarea {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="contactCard2Title" render={({ field }) => (
                <FormItem>
                  <FormLabel>Card 2 Title</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="contactCard2Body" render={({ field }) => (
                <FormItem>
                  <FormLabel>Card 2 Body (use \n for new lines)</FormLabel>
                  <FormControl><Textarea {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="contactCard3Title" render={({ field }) => (
                <FormItem>
                  <FormLabel>Card 3 Title</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="contactCard3Body" render={({ field }) => (
                <FormItem>
                  <FormLabel>Card 3 Body</FormLabel>
                  <FormControl><Textarea {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <Card>
          <CardHeader>
            <CardTitle>Footer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField control={form.control} name="footerBlurb" render={({ field }) => (
              <FormItem>
                <FormLabel>Footer Blurb</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="footerLocation" render={({ field }) => (
              <FormItem>
                <FormLabel>Location Line</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField control={form.control} name="footerGithubUrl" render={({ field }) => (
                <FormItem>
                  <FormLabel>GitHub URL</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="footerTwitterUrl" render={({ field }) => (
                <FormItem>
                  <FormLabel>Twitter URL</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="footerLinkedinUrl" render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn URL</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Saving..." : "Save All Content"}
          </Button>
          {saved && (
            <span className="text-sm text-muted-foreground">Saved — changes are live</span>
          )}
        </div>
      </form>
    </Form>
  );
}
