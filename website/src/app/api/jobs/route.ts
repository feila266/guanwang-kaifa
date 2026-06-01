import { NextRequest, NextResponse } from "next/server";
import { getDb, run, queryOne, queryAll } from "@/lib/db";

export async function GET() {
  getDb();
  const items = queryAll("SELECT * FROM jobs ORDER BY sort_order ASC");
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, department, location, type, salary, description, responsibilities, requirements, sort_order, status } = body;

  if (!title || !department || !description) {
    return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
  }

  getDb();
  run(
    "INSERT INTO jobs (title, department, location, type, salary, description, responsibilities, requirements, sort_order, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [title, department, location || "", type || "全职", salary || "", description, responsibilities || "[]", requirements || "{}", sort_order || 0, status || "published"]
  );
  return NextResponse.json({ ok: true });
}
