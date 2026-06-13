import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const authCookie = request.cookies.get("msfmc-admin-auth")

    if ((!authCookie || authCookie.value !== "true") && !request.nextUrl.pathname.startsWith("/admin/login")) {
      const loginUrl = new URL("/admin/login", request.url)
      loginUrl.searchParams.set("from", request.nextUrl.pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
