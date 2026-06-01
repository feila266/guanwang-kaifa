import { NextRequest, NextResponse } from "next/server";
import { getDb, run } from "@/lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, company, email, phone, service, message, source } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "请填写姓名、邮箱和留言内容" }, { status: 400 });
  }

  try {
    getDb();
    run(
      "INSERT INTO contacts (name, company, email, phone, service, message, source) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, company || null, email, phone || null, service || null, message, source || null]
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "提交失败，请稍后重试" }, { status: 500 });
  }
}
