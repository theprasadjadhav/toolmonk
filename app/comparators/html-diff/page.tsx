import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/html-diff")!;

export const metadata = generateToolMetadata("", "/comparators/html-diff");

const howToSteps = [
  "Paste the <strong>original HTML</strong> into the left panel.",
  "Paste the <strong>modified HTML</strong> into the right panel.",
  "Changes in tags, attributes, and text content are highlighted instantly.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does the HTML diff validate markup?",
    answer: "No. The tool compares HTML as text with syntax highlighting — it does not parse or validate the HTML structure. Use a dedicated HTML validator if you need well-formedness checks.",
  },
  {
    question: "Is my HTML sent to a server?",
    answer: "No. Comparison runs entirely in your browser using Monaco Editor.",
  },
  {
    question: "Can I compare HTML templates?",
    answer: "Yes. Paste two versions of an HTML template — including templating syntax like Jinja, Handlebars, or EJS — and see exactly what changed.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use an HTML Diff Tool?",
    content: "<p>An HTML diff tool compares two versions of HTML markup with syntax highlighting for tags, attributes, and content. It is particularly useful when reviewing template changes in a CMS, comparing the output of a static site generator before and after a configuration change, or verifying that an HTML minifier preserved all elements and attributes.</p><p>Because HTML is deeply nested, even small structural changes (an added wrapper <code>div</code>, a changed class name) can affect layout and styling. A diff tool shows exactly which tags and attributes were added, removed, or modified.</p>",
  },
  {
    title: "HTML Diff Challenges",
    content: "<p>HTML diffs can be noisy because of formatting and whitespace:</p><ul><li><strong>Indentation changes</strong> — reformatting nested HTML touches every line without changing semantics.</li><li><strong>Attribute order</strong> — <code>&lt;div class=\"x\" id=\"y\"&gt;</code> vs <code>&lt;div id=\"y\" class=\"x\"&gt;</code> is identical to the browser but different in the diff.</li><li><strong>Self-closing tags</strong> — <code>&lt;img /&gt;</code> vs <code>&lt;img&gt;</code> is equivalent in HTML5 but shows as a change.</li></ul><p>When reviewing HTML diffs, focus on <strong>structural changes</strong> (new elements, removed elements, changed attributes) and ignore formatting noise.</p>",
  },
];

export default function HtmlDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="html" uploadAccept=".html,.htm" placeholder="paste HTML into both panels to compare" />
    </ToolContainer>
  );
}
