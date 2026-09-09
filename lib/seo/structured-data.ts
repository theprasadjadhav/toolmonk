import type { FAQItem } from "@/lib/tools/types";
import { BRAND_NAME, BRAND_DESCRIPTION, ICON_PATH, LOGO_PNG_PATH } from "@/lib/brand";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://toolmonk.net";

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_NAME,
    url: BASE_URL,
    description: BRAND_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/all-tools?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripHtml(faq.answer),
      },
    })),
  };
}

const APP_CATEGORY_MAP: Record<string, string> = {
  calculators: "FinanceApplication",
  converters: "UtilitiesApplication",
  "dev-tools": "DeveloperApplication",
  "text-tools": "UtilitiesApplication",
  generators: "UtilitiesApplication",
  "image-tools": "MultimediaApplication",
  "pdf-tools": "BusinessApplication",
  "date-time-tools": "UtilitiesApplication",
  "seo-tools": "BusinessApplication",
  "design-tools": "DesignApplication",
  "utility-tools": "UtilitiesApplication",
  comparators: "DeveloperApplication",
  compilers: "DeveloperApplication",
};

export function buildSoftwareAppSchema(tool: {
  title: string;
  description: string;
  path: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.title,
    description: tool.description,
    url: `${BASE_URL}${tool.path}`,
    image: `${BASE_URL}${tool.path}/opengraph-image`,
    applicationCategory:
      APP_CATEGORY_MAP[tool.category ?? ""] ?? "UtilitiesApplication",
    operatingSystem: "Web",
    author: { "@type": "Organization", name: BRAND_NAME, url: BASE_URL },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/OnlineOnly",
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}${LOGO_PNG_PATH}`,
    },
    description: BRAND_DESCRIPTION,
  };
}

export function buildBlogPostingSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  content: string;
}) {
  const body = stripHtml(article.content);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    url: `${BASE_URL}/blog/${article.slug}`,
    image: `${BASE_URL}/blog/${article.slug}/opengraph-image`,
    author: { "@type": "Organization", name: BRAND_NAME, url: BASE_URL },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}${ICON_PATH}` },
    },
    wordCount: body.split(/\s+/).length,
    timeRequired: `PT${article.readingTime}M`,
    articleBody: body,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/blog/${article.slug}`,
    },
  };
}

export function buildItemListSchema(
  name: string,
  url: string,
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function buildArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    url: `${BASE_URL}/compare/${article.slug}`,
    image: `${BASE_URL}/compare/${article.slug}/opengraph-image`,
    author: { "@type": "Organization", name: BRAND_NAME, url: BASE_URL },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}${ICON_PATH}` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/compare/${article.slug}`,
    },
  };
}

