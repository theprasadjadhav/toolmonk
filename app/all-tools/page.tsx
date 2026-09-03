import type { Metadata } from "next";
import { CATEGORIES, getUniqueToolCount } from "@/lib/tools/registry";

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
  return <AllToolsPage />;
}
