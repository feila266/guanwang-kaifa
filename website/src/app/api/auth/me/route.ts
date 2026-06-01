import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-db";
import { queryOne } from "@/lib/db";

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const user = queryOne<User>(
    "SELECT id, email, name, role FROM users WHERE id = ? AND email = ?",
    [session.userId, session.email]
  );

  if (!user) {
    return NextResponse.json({ error: "用户不存在" }, { status: 401 });
  }

  return NextResponse.json({ user });
}
