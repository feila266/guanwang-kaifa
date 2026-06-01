import { SignJWT, jwtVerify } from "jose";
import bcryptjs from "bcryptjs";

/* ========== 常量 ========== */

export const COOKIE_NAME = "admin_token";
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

/* ========== Middleware / Proxy 用的轻量验证 ========== */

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
