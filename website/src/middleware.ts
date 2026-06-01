import { NextRequest, NextResponse } from "next/server";
import { verifyTokenFromCookie } from "@/lib/auth";

/**
 * 全局路由拦截 —— 保护所有 /admin 路由
 * - 已登录：放行
 * - 未登录或 token 无效：重定向到 /admin/login
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 只拦截 /admin 下的页面路由，放过 API 和静态资源
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const cookieHeader = request.headers.get("cookie");
    const session = await verifyTokenFromCookie(cookieHeader);

    if (!session) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  // 匹配所有 /admin 路径（排除 _next 静态资源和 API）
  matcher: ["/admin/:path*"],
};
