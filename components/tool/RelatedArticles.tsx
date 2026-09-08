import Link from "next/link";
import { ARTICLES } from "@/lib/blog/articles";

interface RelatedArticlesProps {
  toolSlug: string;
}

export function RelatedArticles({ toolSlug }: RelatedArticlesProps) {
  const articles = ARTICLES.filter((a) => a.toolSlug === toolSlug);
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="related-articles-heading">
      <h2
        id="related-articles-heading"
        className="text-xl font-bold text-foreground mb-4"
      >
        Related Articles
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group block border border-border bg-surface hover:border-primary transition-colors p-5"
          >
            <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-primary border border-primary px-1.5 py-0.5">
              {article.category}
            </span>
            <h3 className="mt-2 font-mono text-sm text-foreground leading-snug group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="mt-1 text-xs text-foreground-muted leading-relaxed line-clamp-2">
              {article.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
