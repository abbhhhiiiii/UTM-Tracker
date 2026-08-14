import { NextRequest, NextResponse } from "next/server";
const protectedPaths = [
  "/dashboard",
  "/campaigns",
  "/tracking-links",
  "/utm-analyzer",
  "/settings",
];
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    protectedPaths.some((path) => pathname.startsWith(path)) &&
    !request.cookies.get("st_session")?.value
  )
    return NextResponse.redirect(new URL("/login", request.url));
  if (pathname === "/login" && request.cookies.get("st_session")?.value)
    return NextResponse.redirect(new URL("/dashboard", request.url));
  return NextResponse.next();
}
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/campaigns/:path*",
    "/tracking-links/:path*",
    "/utm-analyzer/:path*",
    "/settings/:path*",
    "/login",
  ],
};
