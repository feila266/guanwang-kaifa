import { notFound } from "next/navigation";
import { getPageById } from "@/app/actions/pages";
import PageEditorForm from "./PageEditorForm";

/**
 * /admin/pages/new  → 新建模式（无数据）
 * /admin/pages/[id] → 编辑模式（加载已有数据）
 */
export default async function AdminPageEditor({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // 新建模式
  if (id === "new") {
    return (
      <div>
        <h1 className="text-xl font-bold text-dark mb-6">新建页面</h1>
        <PageEditorForm />
      </div>
    );
  }

  // 编辑模式 — 从数据库加载
  const pageId = Number(id);
  if (Number.isNaN(pageId)) notFound();

  const page = await getPageById(pageId);
  if (!page) notFound();

  return (
    <div>
      <h1 className="text-xl font-bold text-dark mb-6">编辑页面</h1>
      <PageEditorForm
        defaultValues={{
          id: page.id,
          slug: page.slug,
          title: page.title,
          title_en: page.title_en,
          description: page.description,
          description_en: page.description_en,
          keywords: page.keywords,
          content: page.content,
          content_en: page.content_en,
          is_published: page.is_published,
        }}
      />
    </div>
  );
}
