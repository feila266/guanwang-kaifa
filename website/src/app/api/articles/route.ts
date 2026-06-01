import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne, queryAll } from "@/lib/db";

interface Article {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  status: string;
  created_at: string;
}

export async function GET() {
  getDb();
  const articles = queryAll<Article>(
    "SELECT id, title, slug, summary, content, category, status, created_at FROM articles ORDER BY created_at DESC"
  );
  return NextResponse.json(articles);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, slug, summary, content, category, status } = body;

  if (!title || !slug || !content || !category) {
    return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
  }

  getDb();

  const existing = queryOne<{ id: number }>("SELECT id FROM articles WHERE slug = ?", [slug]);
  if (existing) {
    return NextResponse.json({ error: "Slug 已存在" }, { status: 400 });
  }

  run(
    "INSERT INTO articles (title, slug, summary, content, category, status, author_id) VALUES (?, ?, ?, ?, ?, ?, 1)",
    [title, slug, summary || "", content, category, status || "draft"]
  );

  return NextResponse.json({ ok: true });
}
