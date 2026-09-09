import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/cpp-diff")!;

export const metadata = generateToolMetadata("", "/comparators/cpp-diff");

const howToSteps = [
  "Paste the <strong>original C++ source</strong> into the left panel.",
  "Paste the <strong>modified C++ source</strong> into the right panel.",
  "Changes in classes, templates, and methods are highlighted with C++ syntax highlighting.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it compile or analyse C++ code?",
    answer: "No — the tool compares C++ source as text with syntax highlighting only.",
  },
  {
    question: "Can I compare header files (.hpp)?",
    answer: "Yes. Paste the contents of any .cpp or .hpp file and compare them.",
  },
  {
    question: "Is my code sent to a server?",
    answer: "No. Comparison runs entirely in your browser.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a C++ Diff Tool?",
    content: "<p>A C++ diff tool compares two versions of C++ source code with syntax highlighting for classes, templates, namespaces, preprocessor directives, and memory management patterns. C++ code changes often involve complex template metaprogramming and header file modifications that affect compilation across many translation units — a diff tool helps isolate the specific changes.</p><p>Use it when reviewing code changes, comparing header files before and after a refactor, checking whether a compiler upgrade flag change affected the preprocessed output, or verifying merge conflict resolutions in large codebases.</p>",
  },
  {
    title: "C++-Specific Changes to Watch",
    content: "<p>C++ diffs frequently involve:</p><ul><li><strong>Smart pointer migrations:</strong> <code>new Obj()</code> to <code>std::make_unique&lt;Obj&gt;()</code> — changes ownership semantics.</li><li><strong>Move semantics:</strong> Adding <code>std::move()</code> changes whether an object is copied or moved — significant for performance.</li><li><strong>Template changes:</strong> Modifying template parameters or specializations can cause subtle compilation errors or behavior changes.</li><li><strong>Header include changes:</strong> Adding or removing <code>#include</code> directives affects what symbols are available and can change compilation time significantly.</li></ul>",
  },
];

export default function CppDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="cpp" uploadAccept=".cpp,.cc,.cxx,.hpp,.h" placeholder="paste C++ into both panels to compare" />
    </ToolContainer>
  );
}
