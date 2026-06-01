import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  getDb();
  const article = queryOne("SELECT * FROM articles WHERE id = ?", [parseInt(id)]);
  if (!article) return NextResponse.json({ error: "未找到" }, { status: 404 });
  return NextResponse.json(article);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { title, slug, summary, content, category, status } = body;

  getDb();
  run(
    "UPDATE articles SET title=?, slug=?, summary=?, content=?, category=?, status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?",
    [title, slug, summary, content, category, status, parseInt(id)]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  getDb();
  run("DELETE FROM articles WHERE id=?", [parseInt(id)]);
  return NextResponse.json({ ok: true });
}
