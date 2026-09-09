import { TOOLS } from "@/lib/tools/registry";
import { generateToolMetadata } from "@/lib/seo/metadata";
import { ToolContainer } from "@/components/tool/ToolContainer";
import { TextCounter } from "@/components/tools/shared/text/TextCounter";
import { notFound } from "next/navigation";
import type { ToolSectionItem } from "@/lib/tools/types";

export const metadata = generateToolMetadata("word-counter");
const tool = TOOLS.find((t) => t.slug === "word-counter" && t.category === "seo-tools")!;

const howToSteps = [
  "Paste or type your <strong>text</strong> into the input area — any content works, from a single sentence to a full article.",
  "<strong>Word count</strong> is highlighted instantly alongside characters, sentences, paragraphs, and estimated reading time — all updating as you type.",
  "Use the <strong>copy button</strong> next to any statistic to copy that individual value to your clipboard.",
];

const faqs = [
  {
    question: "How are words counted?",
    answer:
      "Words are counted by splitting on <strong>whitespace</strong> — spaces, tabs, and newlines. Any contiguous run of non-whitespace characters counts as one word, including hyphenated words and contractions.",
  },
  {
    question: "What is reading time based on?",
    answer:
      "Reading time is estimated using an average reading speed of <strong>200 words per minute</strong> — a conservative estimate suitable for dense or technical content. Lighter copy is typically read faster.",
  },
  {
    question: "Are special characters counted as words?",
    answer:
      "Punctuation <strong>attached to a word</strong> (such as a trailing period or comma) is counted as part of that word. A standalone punctuation mark surrounded by spaces counts as a separate word.",
  },
  {
    question: "Can I paste from a document or rich text editor?",
    answer:
      "Yes — copy your text from any source and paste it directly. <strong>Formatting is stripped</strong>; only the raw text content is analysed, so heading styles, bold, and links do not affect the counts.",
  },
  {
    question: "Why does word count matter for SEO?",
    answer:
      "While there is no minimum word count that guarantees rankings, <strong>content length</strong> correlates with search performance for many topics. Longer, comprehensive content tends to cover more related terms and answer more user questions. Aim for a length that fully addresses the topic rather than hitting an arbitrary number.",
  },
  {
    question: "What is a good word count for a blog post?",
    answer:
      "For informational blog posts, <strong>1,500–2,500 words</strong> is a common target for competitive topics. Short-form posts of 500–800 words work for news, updates, or narrow topics. In-depth guides and pillar pages often exceed 3,000 words. The right length depends on what competitor pages covering the same topic typically provide.",
  },
  {
    question: "How is the character count calculated?",
    answer:
      "The <strong>character count with spaces</strong> includes every character including spaces. The <strong>character count without spaces</strong> counts only non-space characters. Both counts treat standard letters, digits, and punctuation as individual characters.",
  },
];

const sections: ToolSectionItem[] = [
  {
    title: "Why Word Count Matters for SEO",
    content: `<p>Content length is one of many factors that influence how well a page performs in search results. While there is no magic word count, <strong>comprehensive content</strong> that thoroughly covers a topic tends to rank better than thin pages that only skim the surface.</p><p>Longer content typically includes more related terms, answers more questions, and earns more backlinks — all of which contribute to <strong>topical authority</strong>. Use word count as a guide to gauge whether your content is as thorough as top-ranking competitors on the same topic.</p>`,
  },
  {
    title: "Common Use Cases",
    content: `<ul><li><strong>Blog writing:</strong> Check article length against target word counts before publishing.</li><li><strong>Meta descriptions and titles:</strong> Use the character count to ensure meta text fits within display limits.</li><li><strong>Academic writing:</strong> Verify that essays and reports meet minimum or maximum word requirements.</li><li><strong>Social media:</strong> Check character counts for platforms with strict posting limits.</li><li><strong>Content audits:</strong> Identify thin pages on your site that may benefit from expansion.</li></ul>`,
  },
  {
    title: "Recommended Word Counts by Content Type",
    content: `<p>There is no universal ideal length, but industry research and SERP analysis provide useful benchmarks for different content types:</p>
<ul>
<li><strong>Meta title:</strong> 50–60 characters (not words). Google truncates titles beyond this in search results.</li>
<li><strong>Meta description:</strong> 150–160 characters. This is the snippet shown below your title in Google.</li>
<li><strong>Short blog post or news update:</strong> 500–800 words. Suitable for announcements, quick tips, or narrow topics.</li>
<li><strong>Standard blog post:</strong> 1,000–1,500 words. Works for how-to guides, listicles, and moderately competitive topics.</li>
<li><strong>In-depth guide or pillar page:</strong> 2,000–3,500 words. Targets competitive keywords where top-ranking pages are comprehensive.</li>
<li><strong>Product page:</strong> 300–500 words of unique description. Avoid thin pages that only list specifications.</li>
<li><strong>Landing page:</strong> 500–1,000 words. Balance persuasion with brevity — enough to answer key questions without overwhelming visitors.</li>
</ul>
<p>Always prioritize <strong>content quality over word count</strong>. A concise 800-word article that thoroughly answers the user's question will outperform a padded 2,000-word article that repeats itself.</p>`,
  },
  {
    title: "How to Use Word Count for SEO Content Audits",
    content: `<p>A content audit identifies pages on your site that may need improvement. Word count is one signal — not the only one — that helps spot thin or underperforming content.</p>
<p><strong>Step 1:</strong> Export your sitemap or page list and note the word count for each page's main body content (exclude navigation, footers, and boilerplate).</p>
<p><strong>Step 2:</strong> Compare your word counts to the top 5 ranking pages for the same target keyword. If competitors average 1,500 words and your page has 400, it may lack the depth Google expects.</p>
<p><strong>Step 3:</strong> Check Search Console for pages with high impressions but low click-through rate. These pages appear in results but don't earn clicks — often because the content doesn't match the depth or format users expect.</p>
<p><strong>Step 4:</strong> Expand thin pages with additional sections, worked examples, FAQs, or data that genuinely add value. Avoid keyword stuffing or padding with filler — Google's helpful content system penalizes content that exists primarily for search engines rather than users.</p>`,
  },
];

export default function WordCounterPage() {
  if (!tool) notFound();
  return (
    <ToolContainer tool={tool} howToSteps={howToSteps} faqs={faqs} sections={sections}>
      <TextCounter highlight="words" />
    </ToolContainer>
  );
}
