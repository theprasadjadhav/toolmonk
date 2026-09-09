import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/css-diff")!;

export const metadata = generateToolMetadata("", "/comparators/css-diff");

const howToSteps = [
  "Paste the <strong>original CSS</strong> into the left panel.",
  "Paste the <strong>modified CSS</strong> into the right panel.",
  "Changes in selectors, properties, and values are highlighted instantly.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Can I compare SCSS or Less?",
    answer: "You can paste SCSS or Less content and compare it as text — syntax highlighting is optimised for standard CSS, but the diff engine works on any text.",
  },
  {
    question: "Is my CSS sent to a server?",
    answer: "No. Comparison runs entirely in your browser using Monaco Editor.",
  },
  {
    question: "Can I upload CSS files?",
    answer: "Yes. Each panel has an upload button that loads a local .css file directly into the editor.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a CSS Diff Tool?",
    content: "<p>A CSS diff tool compares two versions of a stylesheet with syntax highlighting for selectors, properties, values, media queries, and CSS custom properties. CSS changes can have far-reaching visual effects across a site — a single changed selector or overridden property can break layouts on pages you did not intend to modify.</p><p>Use it when reviewing theme changes, comparing a design system update, checking whether a CSS framework upgrade altered your custom overrides, or verifying that a CSS minifier or PostCSS plugin did not change any values during processing.</p>",
  },
  {
    title: "CSS-Specific Diff Considerations",
    content: "<p>CSS diffs have unique challenges:</p><ul><li><strong>Property order does not matter</strong> (within a rule), so reordering properties is a cosmetic change — but the diff will flag every moved line.</li><li><strong>Selector specificity changes</strong> — changing <code>.btn</code> to <code>button.btn</code> increases specificity and may override other rules unexpectedly.</li><li><strong>Shorthand vs longhand</strong> — <code>margin: 10px 20px</code> vs separate <code>margin-top</code>, <code>margin-right</code>, etc. — functionally equivalent but different in the diff.</li><li><strong>Custom property changes</strong> — modifying a <code>--color-primary</code> variable affects every rule that references it, but the diff only shows the variable definition changing.</li></ul>",
  },
];

export default function CssDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="css" uploadAccept=".css" placeholder="paste CSS into both panels to compare" />
    </ToolContainer>
  );
}
