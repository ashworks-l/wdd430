import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    authorized({ auth, request }) {
      const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
      const sessionEmail = auth?.user?.email?.trim().toLowerCase();

      const isOwner = Boolean(
        ownerEmail && sessionEmail && sessionEmail === ownerEmail
      );

      const pathname = request.nextUrl.pathname;
      const isDashboard = pathname.startsWith("/dashboard");
      const isLogin = pathname === "/login";

      if (isDashboard) return isOwner;

      if (isLogin && isOwner) {
        return Response.redirect(new URL("/dashboard", request.nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
