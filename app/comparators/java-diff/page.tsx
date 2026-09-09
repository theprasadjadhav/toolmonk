import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/java-diff")!;

export const metadata = generateToolMetadata("", "/comparators/java-diff");

const howToSteps = [
  "Paste the <strong>original Java source</strong> into the left panel.",
  "Paste the <strong>modified Java source</strong> into the right panel.",
  "Changes in classes, methods, and annotations are highlighted with Java syntax highlighting.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it compile or validate Java?",
    answer: "No — the tool compares Java source as text with syntax highlighting. It does not compile or analyse the code.",
  },
  {
    question: "Can I compare Spring Boot or Android code?",
    answer: "Yes. Any Java source file can be compared — framework-specific annotations and syntax are supported through Monaco's Java language mode.",
  },
  {
    question: "Is my code sent to a server?",
    answer: "No. Comparison runs entirely in your browser using Monaco Editor.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a Java Diff Tool?",
    content: "<p>A Java diff tool compares two versions of Java source code with syntax highlighting for classes, methods, annotations, generics, and access modifiers. Java's verbose syntax means that even small logical changes can span many lines — a diff tool helps you focus on what actually changed.</p><p>Use it when reviewing pull requests, comparing two versions of a class after a refactor, checking the output of an automated migration tool (such as Java 8 to 17 upgrades), or verifying that a merge conflict was resolved correctly. The syntax highlighting ensures you can distinguish structural changes (new methods, changed signatures) from cosmetic ones (import reordering, formatting).</p>",
  },
  {
    title: "Common Java Changes to Watch in Diffs",
    content: "<p>Java code reviews frequently involve these types of changes:</p><ul><li><strong>Access modifier changes:</strong> <code>private</code> to <code>public</code> can expose internal implementation to external callers.</li><li><strong>Stream API refactors:</strong> Converting loops to <code>stream().filter().map().collect()</code> — functionally equivalent but harder to debug.</li><li><strong>Record/sealed class migrations:</strong> Java 16+ records replace boilerplate POJOs — the diff shows significant line reduction.</li><li><strong>Exception handling changes:</strong> Catching a broader exception type (<code>Exception</code> vs <code>IOException</code>) can silently swallow unexpected errors.</li></ul>",
  },
];

export default function JavaDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="java" uploadAccept=".java" placeholder="paste Java into both panels to compare" />
    </ToolContainer>
  );
}
