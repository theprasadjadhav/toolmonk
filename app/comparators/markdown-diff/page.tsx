import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/markdown-diff")!;

export const metadata = generateToolMetadata("", "/comparators/markdown-diff");

const howToSteps = [
  "Paste the <strong>original Markdown</strong> into the left panel.",
  "Paste the <strong>modified Markdown</strong> into the right panel.",
  "Changes in headings, links, lists, and formatting are highlighted instantly.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Can I compare README files?",
    answer: "Yes. Paste the content of any .md file. The diff is purely text-based with Markdown syntax highlighting.",
  },
  {
    question: "Does it render the Markdown?",
    answer: "No — the tool compares Markdown source. For rendered preview, use the Markdown Preview tool.",
  },
  {
    question: "Is my content sent to a server?",
    answer: "No. Comparison runs entirely in your browser.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a Markdown Diff Tool?",
    content: "<p>A Markdown diff tool compares two versions of Markdown documents with syntax highlighting for headings, links, code blocks, lists, and emphasis. It is essential for reviewing documentation changes, comparing README updates, checking changelog entries, and verifying that a markdown formatter or linter did not alter content.</p><p>Because Markdown renders to HTML, a single missing blank line or changed heading level can alter the document's structure. A diff tool shows these changes explicitly in the source markup, making them easier to catch than comparing rendered output visually.</p>",
  },
  {
    title: "Markdown Diff Considerations",
    content: "<p>Markdown diffs have specific nuances:</p><ul><li><strong>Blank lines matter:</strong> A missing blank line before a list or heading can prevent proper rendering in some parsers.</li><li><strong>Heading level changes:</strong> <code>##</code> to <code>###</code> changes the document hierarchy and affects table-of-contents generation.</li><li><strong>Link reference changes:</strong> Changing a link URL in a reference-style link (<code>[text][ref]</code>) affects every instance that uses that reference.</li><li><strong>Code fence language:</strong> Changing <code>```js</code> to <code>```typescript</code> changes syntax highlighting without affecting the code content.</li></ul>",
  },
];

export default function MarkdownDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="markdown" uploadAccept=".md,.markdown" placeholder="paste Markdown into both panels to compare" />
    </ToolContainer>
  );
}
