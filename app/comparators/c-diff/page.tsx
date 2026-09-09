import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/c-diff")!;

export const metadata = generateToolMetadata("", "/comparators/c-diff");

const howToSteps = [
  "Paste the <strong>original C source</strong> into the left panel.",
  "Paste the <strong>modified C source</strong> into the right panel.",
  "Changes in functions, structs, and macros are highlighted with C syntax highlighting.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it compile or analyse C code?",
    answer: "No — the tool compares C source as text with syntax highlighting only. It does not run a compiler or static analyser.",
  },
  {
    question: "Can I compare header files (.h)?",
    answer: "Yes. Paste the contents of any .h or .c file and compare them.",
  },
  {
    question: "Is my code sent to a server?",
    answer: "No. Comparison runs entirely in your browser.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a C Diff Tool?",
    content: "<p>A C diff tool compares two versions of C source code with syntax highlighting for functions, preprocessor macros, pointer operations, and struct definitions. C's low-level nature means that small changes — a missing null check, a changed pointer type, an altered macro definition — can have significant consequences.</p><p>Use it when reviewing patches, comparing versions of a library header, checking the effect of compiler flag changes on preprocessed output, or verifying that a refactor preserved pointer arithmetic and memory management behavior.</p>",
  },
  {
    title: "C-Specific Diff Considerations",
    content: "<p>C code diffs often involve:</p><ul><li><strong>Macro changes:</strong> <code>#define</code> modifications affect every file that includes the header, but the diff only shows the macro definition.</li><li><strong>Pointer type changes:</strong> <code>int*</code> to <code>void*</code> or <code>const int*</code> — changes type safety and may introduce subtle bugs.</li><li><strong>Memory management:</strong> Changes to <code>malloc</code>/<code>free</code> patterns, or adding/removing null checks after allocation.</li><li><strong>Struct layout changes:</strong> Adding a field to a struct changes its size and may break binary compatibility with existing compiled code.</li></ul>",
  },
];

export default function CDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="c" uploadAccept=".c,.h" placeholder="paste C into both panels to compare" />
    </ToolContainer>
  );
}
