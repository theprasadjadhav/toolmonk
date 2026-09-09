import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { TextDiff } from "@/components/tools/comparators/TextDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/text-diff")!;

export const metadata = generateToolMetadata("", "/comparators/text-diff");

const howToSteps = [
  "Paste your <strong>original text</strong> into the left panel (A) — this is the baseline.",
  "Paste the <strong>modified text</strong> into the right panel (B) — this is the updated version.",
  "Lines added in B appear in <strong>green</strong>; lines removed from A appear in <strong>red</strong>.",
  "Use <strong>swap</strong> to reverse A and B if needed, or <strong>clear</strong> to reset both panels.",
];

const faqs = [
  {
    question: "How does the text diff work?",
    answer: "The diff compares the two panels line by line using Monaco Editor's built-in diff engine. Added lines are highlighted green, removed lines red. Lines with partial changes show both the old (red) and new (green) content at the same position.",
  },
  {
    question: "Is whitespace included in the comparison?",
    answer: "Yes, by default whitespace differences are included. If two lines differ only in trailing spaces or indentation they will still be flagged as different.",
  },
  {
    question: "Is my text sent to a server?",
    answer: "No. All comparison happens entirely in your browser. Nothing you paste is transmitted.",
  },
  {
    question: "Can I compare files by uploading them?",
    answer: "Yes. Each panel has an upload button. Click it to load a local text file directly into the editor.",
  },
  {
    question: "What does 'identical' mean in the status bar?",
    answer: "Both panels contain the same content, character for character. No differences were found.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a Text Diff Tool?",
    content: "<p>A text diff tool compares two blocks of plain text and highlights every addition, deletion, and modification between them. It is essential whenever you need to verify what changed between two versions of a document, configuration file, or code snippet without reading both versions line by line.</p><p>Common scenarios include: reviewing edits to a document before accepting them, comparing a backup copy against the current version to find accidental changes, verifying that a find-and-replace operation only affected the intended lines, and checking whether two supposedly identical files are truly the same or have subtle differences in whitespace, line endings, or encoding.</p>",
  },
  {
    title: "How Does Line-by-Line Diffing Work?",
    content: "<p>The diff algorithm compares both texts line by line using a technique called the <strong>longest common subsequence (LCS)</strong>. It finds the largest set of lines that appear in both versions in the same order, then marks everything else as either added (present only in the new version) or removed (present only in the old version).</p><p>Lines that exist in both versions but with modifications are shown as a removal of the old line and an addition of the new line at the same position. This is why a single-character change in a long line results in the entire line being highlighted — the diff operates at the line level, not the character level. Some advanced diff tools offer <strong>inline character-level highlighting</strong> that shows exactly which characters within a line were changed.</p>",
  },
];

export default function TextDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <TextDiff />
    </ToolContainer>
  );
}
