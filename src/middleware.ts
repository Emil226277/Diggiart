import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
    const token = req.nextauth.token;

    if (isAdminRoute && !token?.isAdmin) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => Boolean(token),
    },
    pages: {
      signIn: "/login",
    },
  },
);

export const config = {
  // /onboarding kasıtlı olarak korunmuyor: misafirler 4. adıma (ödeme) kadar
  // giriş yapmadan ilerleyebilir, hesap oluşturma/giriş sadece ödemeden önce
  // adım 4'te istenir.
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
