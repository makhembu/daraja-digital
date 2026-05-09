export interface SiteSettings {
  id: string;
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
  updatedAt: Date;
}

export interface PhilosophyItem {
  title: string;
  body: string;
}
