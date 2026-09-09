import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/python-diff")!;

export const metadata = generateToolMetadata("", "/comparators/python-diff");

const howToSteps = [
  "Paste the <strong>original Python script</strong> into the left panel.",
  "Paste the <strong>modified Python script</strong> into the right panel.",
  "Changes in functions, classes, and logic are highlighted with full Python syntax highlighting.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it check Python syntax?",
    answer: "No — the tool compares Python source code as text with syntax highlighting. It does not execute or lint the code.",
  },
  {
    question: "Does indentation affect the diff?",
    answer: "Yes. Python is indentation-sensitive, and indentation differences will be flagged as changed lines. This is intentional — indentation changes in Python often have semantic meaning.",
  },
  {
    question: "Is my code sent to a server?",
    answer: "No. Comparison runs entirely in your browser using Monaco Editor.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a Python Diff Tool?",
    content: "<p>A Python diff tool compares two versions of Python source code with syntax highlighting that distinguishes keywords, strings, comments, decorators, and indentation — all of which carry semantic meaning in Python.</p><p>Python's significant whitespace makes diff tools especially valuable: a change from spaces to tabs, or a shift in indentation level, can alter the meaning of the code without any visible change in a plain text view. A syntax-highlighted diff makes these changes immediately obvious. Use it when reviewing code changes, comparing two versions of a script, or verifying that a formatter like Black or autopep8 only changed style without altering logic.</p>",
  },
  {
    title: "Python-Specific Diff Considerations",
    content: "<p>Python code has unique characteristics that affect how diffs are interpreted:</p><ul><li><strong>Indentation changes are logic changes.</strong> Moving a line one level deeper puts it inside a different block — this is not just formatting.</li><li><strong>String quote style:</strong> Changing from single quotes to double quotes (or vice versa) is a style change that tools like Black may apply automatically.</li><li><strong>F-string conversions:</strong> <code>\"Hello \" + name</code> to <code>f\"Hello {name}\"</code> — functionally equivalent but visually different.</li><li><strong>Type hint additions:</strong> Adding <code>def func(x: int) -> str:</code> annotations does not change runtime behavior but affects static analysis.</li></ul>",
  },
];

export default function PythonDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="python" uploadAccept=".py" placeholder="paste Python into both panels to compare" />
    </ToolContainer>
  );
}
