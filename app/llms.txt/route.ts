import { TOOLS, CATEGORIES } from "@/lib/tools/registry";
import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://toolmonk.net";

export function GET() {
  const tools = TOOLS.filter((t) => !t.aliasOf);

  const lines = [
    "# ToolMonk",
    `> ${tools.length} free online tools for developers, designers, students, and professionals. No signup required.`,
    "",
    "## Categories",
    ...CATEGORIES.map(
      (c) => `- [${c.title}](${BASE_URL}${c.path}): ${c.description}`
    ),
    "",
    "## Tools",
    ...tools.map(
      (t) => `- [${t.title}](${BASE_URL}${t.path}): ${t.description}`
    ),
    "",
    "## Key Pages",
    `- [All Tools](${BASE_URL}/all-tools): Browse all tools by category`,
    `- [Blog](${BASE_URL}/blog): Guides and tutorials`,
    `- [Compare](${BASE_URL}/compare): Head-to-head tool comparisons`,
    `- [About](${BASE_URL}/about): About ToolMonk`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
