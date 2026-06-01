import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  getDb();
  const item = queryOne("SELECT * FROM cases WHERE id = ?", [parseInt(id)]);
  if (!item) return NextResponse.json({ error: "未找到" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { title, slug, industry, period, location, background, pain_points, services, results, evaluation, sort_order, status } = body;

  getDb();
  run(
    "UPDATE cases SET title=?, slug=?, industry=?, period=?, location=?, background=?, pain_points=?, services=?, results=?, evaluation=?, sort_order=?, status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?",
    [title, slug, industry, period, location, background, pain_points, services, results, evaluation, sort_order, status, parseInt(id)]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  getDb();
  run("DELETE FROM cases WHERE id=?", [parseInt(id)]);
  return NextResponse.json({ ok: true });
}
