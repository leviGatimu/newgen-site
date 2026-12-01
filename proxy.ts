import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/session.shared";

/**
 * Cheap gate only. (Next 16 calls this file `proxy`; it was `middleware`.)
 *
 * This runs on the Edge runtime, where Prisma and node:crypto are not
 * available — so this checks nothing more than whether a session cookie is
 * present, to bounce anonymous traffic before it costs a render. The real
 * check (does the token resolve to a live, active user?) happens in the admin
 * layout, which is the actual authorisation boundary. A forged cookie gets
 * past this gate and is rejected there.
 *
 * The matcher deliberately covers only /admin, so the public marketing pages
 * keep their static prerendering.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname === "/admin/login") {
    if (hasCookie) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!hasCookie) {
    const login = new URL("/admin/login", request.url);
    // Preserve where they were heading so login can send them back.
    if (pathname !== "/admin") login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
