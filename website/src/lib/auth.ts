import { SignJWT, jwtVerify } from "jose";
import bcryptjs from "bcryptjs";
import { cookies } from "next/headers";
import { queryOne } from "@/lib/db";

/* ========== 常量 ========== */

const COOKIE_NAME = "admin_token";
const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "yyahehs-default-secret-change-in-production"
);
const EXPIRES_IN = "7d";

/* ========== 密码 ========== */

export async function hashPassword(password: string): Promise<string> {
  return bcryptjs.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcryptjs.compare(password, hash);
}

/* ========== JWT ========== */

interface TokenPayload {
  userId: number;
  email: string;
  role: string;
}

export async function signToken(payload: TokenPayload): Promise<string> {
  return new SignJWT(payload as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(SECRET);
}

export async function verifyToken(
  token: string
): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
}

/* ========== Session ========== */

export interface SessionUser {
  userId: number;
  email: string;
  role: string;
}

/** 从 Cookie 中读取并验证当前登录用户 */
export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

/** 设置登录 Cookie（HttpOnly + Secure + SameSite=Lax） */
export async function setSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 天
  });
}

/** 清除登录 Cookie */
export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

/* ========== 管理员初始化 ========== */

/**
 * 如果 users 表为空，自动创建默认管理员账户。
 * 首次部署或数据库重建时无需手动跑种子脚本。
 */
export async function ensureAdmin(): Promise<void> {
  const existing = queryOne<{ id: number }>(
    "SELECT id FROM users LIMIT 1"
  );
  if (existing) return;

  const hash = await hashPassword("admin123456");
  const { run } = await import("@/lib/db");
  run(
    "INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)",
    ["admin@example.com", hash, "管理员", "ADMIN"]
  );
}

/* ========== Middleware 用的轻量验证 ========== */

/**
 * 仅验证 token 签名和有效期，不查数据库。
 * 用于 middleware.ts 中的路由拦截。
 */
export async function verifyTokenFromCookie(
  cookieHeader: string | null
): Promise<TokenPayload | null> {
  if (!cookieHeader) return null;
  // 从 "admin-token=xxx; ..." 中提取 token
  const match = cookieHeader
    .split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith(`${COOKIE_NAME}=`));
  if (!match) return null;

  const token = match.split("=")[1];
  return verifyToken(token);
}
