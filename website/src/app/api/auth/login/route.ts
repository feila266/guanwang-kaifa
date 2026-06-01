import { NextRequest, NextResponse } from "next/server";
import {
  verifyPassword,
  signToken,
} from "@/lib/auth";
import { ensureAdmin, setSessionCookie } from "@/lib/auth-db";
import { queryOne } from "@/lib/db";

interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
}

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: "请输入邮箱和密码" }, { status: 400 });
  }

  // 首次访问自动创建默认管理员
  await ensureAdmin();

  const user = queryOne<User>(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (!user) {
    return NextResponse.json({ error: "邮箱或密码错误" }, { status: 401 });
  }

  // bcryptjs 校验
  const valid = await verifyPassword(password, user.password);
  if (!valid) {
    return NextResponse.json({ error: "邮箱或密码错误" }, { status: 401 });
  }

  // JWT 签发 + 写入 HttpOnly Cookie
  const token = await signToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });
  await setSessionCookie(token);

  return NextResponse.json({
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
}
