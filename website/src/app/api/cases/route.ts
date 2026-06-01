import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne, queryAll } from "@/lib/db";

export async function GET() {
  getDb();
  const items = queryAll("SELECT * FROM cases ORDER BY sort_order ASC");
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, slug, industry, period, location, background, pain_points, services, results, evaluation, sort_order, status } = body;

  if (!title || !slug || !industry || !background) {
    return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
  }

  getDb();
  const existing = queryOne("SELECT id FROM cases WHERE slug = ?", [slug]);
  if (existing) {
    return NextResponse.json({ error: "Slug 已存在" }, { status: 400 });
  }

  run(
    "INSERT INTO cases (title, slug, industry, period, location, background, pain_points, services, results, evaluation, sort_order, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [title, slug, industry, period || "", location || "", background, pain_points || "[]", services || "[]", results || "[]", evaluation || "", sort_order || 0, status || "published"]
  );
  return NextResponse.json({ ok: true });
}
