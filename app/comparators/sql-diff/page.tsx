import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { SyntaxDiff } from "@/components/tools/comparators/SyntaxDiff";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

const tool = TOOLS.find((t) => t.path === "/comparators/sql-diff")!;

export const metadata = generateToolMetadata("", "/comparators/sql-diff");

const howToSteps = [
  "Paste the <strong>original SQL</strong> into the left panel.",
  "Paste the <strong>modified SQL</strong> into the right panel.",
  "Changes in queries, schema definitions, and stored procedures are highlighted instantly.",
  "Use <strong>swap</strong> to reverse panels or <strong>clear</strong> to reset.",
];

const faqs = [
  {
    question: "Does it validate SQL syntax?",
    answer: "No — the tool compares SQL as text with syntax highlighting. It does not connect to a database or validate queries.",
  },
  {
    question: "Can I compare migration scripts?",
    answer: "Yes. Paste two versions of a migration script to see exactly what changed — new tables, altered columns, or modified indexes.",
  },
  {
    question: "Is my SQL sent to a server?",
    answer: "No. Comparison runs entirely in your browser.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "When Should You Use a SQL Diff Tool?",
    content: "<p>A SQL diff tool compares two versions of SQL queries, schema definitions, or migration scripts with syntax highlighting for keywords, table names, column names, and clauses. SQL changes can directly affect data integrity and performance — a diff tool ensures you review every modification before it runs against a production database.</p><p>Use it when reviewing database migration scripts, comparing stored procedures before and after optimization, checking schema changes (ALTER TABLE, CREATE INDEX), or verifying that a query refactor preserved the correct JOIN conditions and WHERE clauses.</p>",
  },
  {
    title: "SQL-Specific Changes to Watch",
    content: "<p>SQL diffs require careful attention because changes affect live data:</p><ul><li><strong>JOIN type changes:</strong> <code>INNER JOIN</code> to <code>LEFT JOIN</code> changes which rows are returned — this can silently produce different result sets.</li><li><strong>WHERE clause modifications:</strong> Changing a filter condition can dramatically increase or decrease the rows affected by an UPDATE or DELETE.</li><li><strong>Index changes:</strong> Adding or dropping an index does not change query results but can change performance by orders of magnitude.</li><li><strong>Column type changes:</strong> <code>ALTER COLUMN</code> can cause data truncation or conversion errors on existing data.</li></ul><p>Always review SQL diffs in the context of the data they will affect, not just the syntax.</p>",
  },
];

export default function SqlDiffPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <SyntaxDiff language="sql" uploadAccept=".sql" placeholder="paste SQL into both panels to compare" />
    </ToolContainer>
  );
}
