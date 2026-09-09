import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/ts-diff")!;

export const metadata = generateToolMetadata("", "/comparators/ts-diff");

const howToSteps = [
  "Paste the <strong>original TypeScript</strong> into the left panel.",
  "Paste the <strong>modified TypeScript</strong> into the right panel.",
  "Changes in types, interfaces, and logic are highlighted with full TypeScript syntax highlighting.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it type-check or validate TypeScript?",
    answer: "No — the tool compares TypeScript source as text with syntax highlighting. It does not run the TypeScript compiler.",
  },
  {
    question: "Can I compare .tsx files?",
    answer: "Yes. Paste the content of .tsx files — JSX syntax is supported by the TypeScript language mode in Monaco.",
  },
  {
    question: "Is my code sent to a server?",
    answer: "No. Comparison runs entirely in your browser.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a TypeScript Diff Tool?",
    content: "<p>A TypeScript diff tool compares two versions of TypeScript code with syntax highlighting that understands types, interfaces, generics, and decorators. This is especially useful when reviewing type definition changes that can have cascading effects across a codebase.</p><p>Common use cases include: comparing interface or type alias changes before and after a refactor, reviewing <code>tsconfig.json</code> changes that affect compilation behavior, verifying that a JavaScript-to-TypeScript migration preserved all logic while adding type annotations, and checking generated <code>.d.ts</code> declaration files for unexpected changes.</p>",
  },
  {
    title: "TypeScript-Specific Changes to Watch For",
    content: "<p>TypeScript changes often involve type-level modifications that do not affect runtime behavior but can break compilation:</p><ul><li><strong>Type narrowing changes:</strong> Altering type guards or conditional types can cause downstream compile errors.</li><li><strong>Generic constraint changes:</strong> Modifying <code>extends</code> constraints on generics can break type inference for callers.</li><li><strong>Strict mode additions:</strong> Enabling <code>strictNullChecks</code> or <code>noImplicitAny</code> in <code>tsconfig.json</code> can surface hundreds of new errors.</li><li><strong>Union type changes:</strong> Adding or removing members of a union type affects every switch/case and type guard that handles it.</li></ul><p>A diff tool helps you see exactly which type definitions changed and assess whether the changes are intentional or accidental.</p>",
  },
];

export default function TsDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="typescript" uploadAccept=".ts,.tsx" placeholder="paste TypeScript into both panels to compare" />
    </ToolContainer>
  );
}
