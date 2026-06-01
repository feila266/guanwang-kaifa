"use client";

import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { deletePage } from "@/app/actions/pages";

export default function PageActions({
  slug,
  id,
}: {
  slug: string;
  id: number;
}) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`确定删除页面「/${slug}」？此操作不可撤销。`)) return;
    const result = await deletePage(slug);
    if (result.ok) {
      router.refresh();
    } else {
      alert(result.error ?? "删除失败");
    }
  }

  return (
    <div className="inline-flex items-center gap-1">
      <button
        onClick={() => router.push(`/admin/pages/${id}`)}
        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary-light transition-colors"
        title="编辑"
      >
        <Pencil className="h-3.5 w-3.5" />
        编辑
      </button>
      <button
        onClick={handleDelete}
        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
        title="删除"
      >
        <Trash2 className="h-3.5 w-3.5" />
        删除
      </button>
    </div>
  );
}
