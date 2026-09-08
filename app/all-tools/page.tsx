import type { Metadata } from "next";
import { CATEGORIES, TOOLS, getUniqueToolCount } from "@/lib/tools/registry";
import { buildItemListSchema, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://toolmonk.net";
import { AllToolsPage } from "@/components/tool/AllToolsPage";

const BASE_METADATA: Metadata = {
  title: "All Tools",
  description: `Browse all ${getUniqueToolCount()} free online tools across ${CATEGORIES.length} categories. Calculators, converters, dev tools, text tools, generators, image tools, and more.`,
  alternates: { canonical: `${BASE_URL}/all-tools` },
};

export async function generateMetadata(
  { searchParams }: { searchParams: Promise<{ q?: string }> }
): Promise<Metadata> {
  const { q } = await searchParams;
  if (q) {
    return { ...BASE_METADATA, robots: { index: false, follow: true } };
  }
  return BASE_METADATA;
}

export default function AllToolsRoute() {
  const items = TOOLS.filter((t) => !t.aliasOf).map((t) => ({
    name: t.title,
    url: `${BASE_URL}${t.path}`,
  }));
  const itemListSchema = buildItemListSchema("All Tools", `${BASE_URL}/all-tools`, items);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "All Tools", path: "/all-tools" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <AllToolsPage />
    </>
  );
}
