"use server";

import { revalidatePath } from "next/cache";
import { queryAll, queryOne, run } from "@/lib/db";
import type { PageRow } from "@/lib/types";

/* ==================== 查询 ==================== */

/** 获取所有已发布页面的 slug（供 generateStaticParams 使用） */
export async function getAllPublishedSlugs(): Promise<string[]> {
  const rows = queryAll<{ slug: string }>(
    "SELECT slug FROM pages WHERE is_published = 1"
  );
  return rows.map((r) => r.slug);
}

/** 根据 slug 获取单个页面数据 */
export async function getPageBySlug(slug: string): Promise<PageRow | null> {
  return queryOne<PageRow>(
    "SELECT * FROM pages WHERE slug = ? AND is_published = 1",
    [slug]
  );
}

/** 获取所有页面（后台管理用） */
export async function getAllPages(): Promise<PageRow[]> {
  return queryAll<PageRow>("SELECT * FROM pages ORDER BY updated_at DESC");
}

/** 根据 ID 获取单个页面（后台编辑用，不限发布状态） */
export async function getPageById(id: number): Promise<PageRow | null> {
  return queryOne<PageRow>("SELECT * FROM pages WHERE id = ?", [id]);
}

/* ==================== 写入 ==================== */

/** 创建或更新页面内容，完成后立即 revalidatePath */
export async function upsertPage(data: {
  slug: string;
  title?: string;
  title_en?: string;
  description?: string;
  description_en?: string;
  keywords?: string;
  og_image?: string;
  content?: string;
  content_en?: string;
  is_published?: number;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const existing = queryOne<PageRow>(
      "SELECT id FROM pages WHERE slug = ?",
      [data.slug]
    );

    if (existing) {
      // UPDATE — 只更新传入的字段
      const fields: string[] = [];
      const values: unknown[] = [];

      for (const [key, val] of Object.entries(data)) {
        if (key === "slug" || val === undefined) continue;
        fields.push(`${key} = ?`);
        values.push(val);
      }
      fields.push("updated_at = datetime('now','localtime')");
      values.push(data.slug);

      run(
        `UPDATE pages SET ${fields.join(", ")} WHERE slug = ?`,
        values
      );
    } else {
      // INSERT — 缺省值由列定义提供
      run(
        `INSERT INTO pages (slug, title, title_en, description, description_en, keywords, og_image, content, content_en, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.slug,
          data.title ?? "",
          data.title_en ?? "",
          data.description ?? "",
          data.description_en ?? "",
          data.keywords ?? "",
          data.og_image ?? "",
          data.content ?? "",
          data.content_en ?? "",
          data.is_published ?? 1,
        ]
      );
    }

    // ★ 核心：清除该页面的静态缓存，实现 ISR 增量刷新
    revalidatePath(`/${data.slug}`);

    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: message };
  }
}

/** 删除页面 */
export async function deletePage(
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    run("DELETE FROM pages WHERE slug = ?", [slug]);
    revalidatePath(`/${slug}`);
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: message };
  }
}
