import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/js-diff")!;

export const metadata = generateToolMetadata("", "/comparators/js-diff");

const howToSteps = [
  "Paste the <strong>original JavaScript</strong> into the left panel.",
  "Paste the <strong>modified JavaScript</strong> into the right panel.",
  "Changes in functions, variables, and logic are highlighted with full JS syntax highlighting.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it validate JavaScript syntax?",
    answer: "No — the tool compares JavaScript as text with syntax highlighting. It does not execute or lint the code.",
  },
  {
    question: "Can I compare minified JavaScript?",
    answer: "Yes. The diff works on any text. For a more readable comparison, format both inputs with consistent indentation first.",
  },
  {
    question: "Is my code sent to a server?",
    answer: "No. Comparison runs entirely in your browser using Monaco Editor — the same engine that powers VS Code.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a JavaScript Diff Tool?",
    content: "<p>A JavaScript diff tool compares two versions of JavaScript code with full syntax highlighting, making it easier to spot changes in logic, variable names, imports, and function signatures. Unlike plain text diff, syntax-aware comparison helps you distinguish meaningful code changes from formatting-only edits.</p><p>Use it when reviewing pull requests locally, comparing a minified bundle against the source, debugging why a script behaves differently after an update, or verifying that a linting or formatting pass did not change any logic. It is also valuable for comparing two implementations of the same function to understand their differences.</p>",
  },
  {
    title: "Common JavaScript Changes That Diff Tools Catch",
    content: "<p>JavaScript code changes often involve subtle modifications that are easy to miss in manual review:</p><ul><li><strong>Variable scope changes:</strong> <code>var</code> to <code>let</code> or <code>const</code> — affects hoisting and scope behavior.</li><li><strong>Arrow function conversions:</strong> <code>function(x) { return x; }</code> to <code>(x) => x</code> — changes <code>this</code> binding.</li><li><strong>Optional chaining:</strong> <code>obj && obj.prop</code> to <code>obj?.prop</code> — different behavior with falsy values like <code>0</code> or <code>''</code>.</li><li><strong>Import changes:</strong> Named imports, default imports, and dynamic imports have different tree-shaking implications.</li></ul><p>A diff tool with syntax highlighting makes these changes immediately visible by coloring the added and removed code in context.</p>",
  },
];

export default function JsDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="javascript" uploadAccept=".js,.mjs,.cjs" placeholder="paste JavaScript into both panels to compare" />
    </ToolContainer>
  );
}
