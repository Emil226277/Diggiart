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
  // /onboarding qəsdən qorunmur: qonaqlar 4-cü addıma (ödəniş) qədər
  // daxil olmadan irəliləyə bilər, hesab yaratma/daxil olma yalnız ödənişdən
  // əvvəl 4-cü addımda tələb olunur.
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
