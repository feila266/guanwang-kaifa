import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { getDb, queryOne } from "@/lib/db";

interface Article {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  created_at: string;
}

const categoryColors: Record<string, string> = {
  公司新闻: "bg-primary-light text-primary",
  行业资讯: "bg-green-50 text-secondary",
  通知公告: "bg-orange-50 text-accent",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  getDb();
  const article = queryOne<Article>(
    "SELECT title, summary FROM articles WHERE slug = ? AND status = 'published'",
    [slug]
  );
  if (!article) return { title: "文章未找到" };
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  getDb();
  const article = queryOne<Article>(
    "SELECT id, title, slug, summary, content, category, created_at FROM articles WHERE slug = ? AND status = 'published'",
    [slug]
  );

  if (!article) {
    return (
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-2xl font-bold text-dark mb-4">文章未找到</h1>
          <Link href="/news" className="text-primary hover:text-primary-dark text-sm">
            ← 返回新闻列表
          </Link>
        </div>
      </section>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.created_at,
    author: {
      "@type": "Organization",
      name: "苏州盈谊安环科技有限公司",
    },
    publisher: {
      "@type": "Organization",
      name: "苏州盈谊安环科技有限公司",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Article Header */}
      <section className="bg-primary hero-gradient py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            返回新闻列表
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryColors[article.category] || "bg-white/10 text-white"}`}>
              <Tag className="h-3 w-3" aria-hidden="true" />
              {article.category}
            </span>
            <time className="text-xs text-white/60" dateTime={article.created_at}>
              {article.created_at?.slice(0, 10)}
            </time>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            {article.title}
          </h1>
        </div>
      </section>

      {/* Article Content */}
      <article className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-sm sm:text-base text-dark-light leading-relaxed whitespace-pre-line">
            {article.content}
          </div>
        </div>
      </article>

      {/* Bottom nav */}
      <section className="bg-light-bg py-8 border-t border-gray-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 flex justify-between items-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回新闻列表
          </Link>
          <Link
            href="/contact?from=news-article"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
          >
            有疑问？联系我们
          </Link>
        </div>
      </section>
    </>
  );
}
