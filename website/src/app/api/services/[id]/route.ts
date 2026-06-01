import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  getDb();
  const item = queryOne("SELECT * FROM services WHERE id = ?", [parseInt(id)]);
  if (!item) return NextResponse.json({ error: "未找到" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { name, slug, category, description, features, process_steps, industries, sort_order, status } = body;

  getDb();
  run(
    "UPDATE services SET name=?, slug=?, category=?, description=?, features=?, process_steps=?, industries=?, sort_order=?, status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?",
    [name, slug, category, description, features, process_steps, industries, sort_order, status, parseInt(id)]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  getDb();
  run("DELETE FROM services WHERE id=?", [parseInt(id)]);
  return NextResponse.json({ ok: true });
}
