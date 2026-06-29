import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  const useLocalMock = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === 'local';

  if (useLocalMock) {
    const sessionCookie = req.cookies.get("local-admin-session")?.value;
    const pathname = req.nextUrl.pathname;

    // ✅ biarin login page lewat
    if (pathname === "/admin/login") {
      return res;
    }

    // 🔒 protect admin page selain login
    if (sessionCookie !== "true" && pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    return res;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            res.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = req.nextUrl.pathname;

  // ✅ biarin login page lewat
  if (pathname === "/admin/login") {
    return res;
  }

  // 🔒 protect admin page selain login
  if (!session && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  return res;
}


export const config = {
  matcher: ["/admin/:path*"],
};