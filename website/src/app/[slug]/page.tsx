import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPublishedSlugs, getPageBySlug } from "@/app/actions/pages";
import type { PageRow } from "@/lib/types";

/* ==================== 静态参数生成 ==================== */

/**
 * 构建阶段：从 SQLite 读取所有已发布页面的 slug，
 * 让 Next.js 预渲染这些页面为静态 HTML。
 */
export async function generateStaticParams(): Promise<
  { slug: string }[]
> {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

/* ==================== 元数据生成（SEO/GEO） ==================== */

/**
 * 每个页面的 TDK（Title / Description / Keywords）在构建时
 * 从数据库静态生成，确保搜索引擎爬虫直接拿到完整的 meta 标签。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    return { title: "页面未找到" };
  }

  return {
    title: page.title || undefined,
    description: page.description || undefined,
    keywords: page.keywords || undefined,
    openGraph: {
      title: page.title || undefined,
      description: page.description || undefined,
      images: page.og_image ? [{ url: page.og_image }] : [],
      type: "website",
      locale: "zh_CN",
    },
    alternates: {
      canonical: `https://www.yyahehs.com/${slug}`,
    },
  };
}

/* ==================== 页面组件 ==================== */

/**
 * CMS 管理的动态页面组件。
 * 数据在构建时（SSG）从 SQLite 读取并预渲染为静态 HTML。
 * 后台调用 upsertPage() 后通过 revalidatePath 实现按需刷新。
 */
export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      {/* 标题 */}
      <h1 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
        {page.title}
      </h1>

      {/* 更新时间 */}
      <p className="mt-3 text-sm text-gray-medium">
        最后更新：{page.updated_at}
      </p>

      {/* 正文内容 —— 后台存储 HTML，直接渲染 */}
      <article
        className="prose prose-lg mt-10 max-w-none
                   prose-headings:text-dark prose-p:text-dark-light
                   prose-a:text-primary hover:prose-a:text-primary-dark
                   prose-img:rounded-lg"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </section>
  );
}
