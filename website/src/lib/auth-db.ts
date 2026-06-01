import { cookies } from "next/headers";
import { getDb, queryOne } from "./db";
import { signToken, COOKIE_NAME } from "./auth";

/** 检查是否存在管理员，不存在则自动创建默认账号 */
export async function ensureAdmin() {
  const db = getDb();
  const admin = queryOne<{ id: number }>(
    "SELECT id FROM users WHERE role = 'admin' LIMIT 1"
  );
  if (!admin) {
    const { hashPassword } = await import("./auth");
    const hashed = await hashPassword("admin123456");
    db.prepare(
      "INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)"
    ).run("admin@example.com", hashed, "管理员", "admin");
  }
}

/**
 * 读取请求中的 Cookie 并验证 admin_token
 * 用于 Server Components / Route Handlers（需要 next/headers）
 */
export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const { verifyToken } = await import("./auth");
  const payload = await verifyToken(token);
  if (!payload) return null;

  const db = getDb();
  const user = queryOne<{ id: number; email: string; role: string }>(
    "SELECT id, email, role FROM users WHERE id = ? AND email = ?",
    [payload.userId, payload.email]
  );
  if (!user) return null;

  return { userId: user.id, email: user.email, role: user.role };
}

/** 设置登录 Cookie（HttpOnly + Secure + SameSite=Lax） */
export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 天
  });
}

/** 清除登录 Cookie */
export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
