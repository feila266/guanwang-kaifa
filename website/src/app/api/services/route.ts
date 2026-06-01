import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne, queryAll } from "@/lib/db";

export async function GET() {
  getDb();
  const items = queryAll("SELECT * FROM services ORDER BY sort_order ASC");
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, slug, category, description, features, process_steps, industries, sort_order, status } = body;

  if (!name || !slug || !category || !description) {
    return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
  }

  getDb();

  const existing = queryOne("SELECT id FROM services WHERE slug = ?", [slug]);
  if (existing) {
    return NextResponse.json({ error: "Slug 已存在" }, { status: 400 });
  }

  run(
    "INSERT INTO services (name, slug, category, description, features, process_steps, industries, sort_order, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [name, slug, category, description, features || "[]", process_steps || "[]", industries || "[]", sort_order || 0, status || "published"]
  );

  return NextResponse.json({ ok: true });
}
