import { site } from "../data/site";
import { calcHref } from "../data/calculators";
import type { Calculator } from "../data/calculators";

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  foundingDate: site.founded,
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/logo.svg`,
    width: 512,
    height: 512,
  },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: site.url,
  name: site.name,
  description: site.description,
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: new URL(item.path, site.url).toString(),
  })),
});

export const appSchema = (calc: Calculator) => ({
  "@type": "WebApplication",
  name: calc.name,
  url: new URL(calcHref(calc.slug), site.url).toString(),
  description: calc.description,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript for live results",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": ORG_ID },
  dateModified: calc.updated,
  featureList: calc.blurb,
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const articleSchema = (opts: {
  title: string;
  description: string;
  path: string;
  updated: string;
  minutes: number;
  section?: string;
  image?: string;
}) => ({
  "@type": "Article",
  headline: opts.title,
  description: opts.description,
  ...(opts.image ? { image: new URL(opts.image, site.url).toString() } : {}),
  mainEntityOfPage: new URL(opts.path, site.url).toString(),
  datePublished: opts.updated,
  dateModified: opts.updated,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
  articleSection: opts.section,
  timeRequired: `PT${opts.minutes}M`,
  inLanguage: "en",
});

export const howToSchema = (opts: { name: string; description: string; steps: string[] }) => ({
  "@type": "HowTo",
  name: opts.name,
  description: opts.description,
  totalTime: "PT2M",
  step: opts.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
});

export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
