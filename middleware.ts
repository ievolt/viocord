import { NextRequest, NextResponse } from "next/server";
import { verifyJWT } from "./lib/token";
import { getErrorResponse } from "@/lib/api-error";

interface AuthenticatedRequest extends NextRequest {
  user: {
    id: string;
  };
}

let redirectToSignIn = false;

export async function middleware(req: NextRequest) {
  let token: string | undefined;
  const response = NextResponse.next();

  if (req.cookies.has("token")) {
    token = req.cookies.get("token")?.value;
  } else if (req.headers.get("Authorization")?.startsWith("Bearer ")) {
    token = req.headers.get("Authorization")?.substring(7);
  }

  if (
    req.nextUrl.pathname.startsWith("/sign-in") &&
    (!token || redirectToSignIn)
  )
    return;

  if (
    !token &&
    (req.nextUrl.pathname.startsWith("/api/users") ||
      req.nextUrl.pathname.startsWith("/api/auth/sign-out"))
  ) {
    response.headers.set("X-USER-ID", "");
  }

  if (
    !token &&
    (req.nextUrl.pathname.startsWith("/api/channels") ||
      req.nextUrl.pathname.startsWith("/api/direct-messages") ||
      req.nextUrl.pathname.startsWith("/api/livekit") ||
      req.nextUrl.pathname.startsWith("/api/members") ||
      req.nextUrl.pathname.startsWith("/api/messages") ||
      req.nextUrl.pathname.startsWith("/api/profile") ||
      req.nextUrl.pathname.startsWith("/api/servers"))
  ) {
    return getErrorResponse(
      401,
      "You are not signed in. Please provide a token to gain access."
    );
  }

  try {
    if (token) {
      const { sub } = await verifyJWT<{ sub: string }>(token);
      response.headers.set("X-USER-ID", sub);
      (req as AuthenticatedRequest).user = { id: sub };
    }
  } catch (error) {
    redirectToSignIn = true;
    if (req.nextUrl.pathname.startsWith("/api")) {
      return getErrorResponse(401, "Token is invalid or user doesn't exists");
    }

    return NextResponse.redirect(
      new URL(`/sign-in?${new URLSearchParams({ error: "badauth" })}`, req.url)
    );
  }

  const authUser = (req as AuthenticatedRequest).user;

  if (!authUser) {
    return NextResponse.redirect(
      new URL(
        `/sign-in?${new URLSearchParams({
          error: "badauth",
          forceSignIn: "true",
        })}`,
        req.url
      )
    );
  }

  if (req.url.includes("/sign-in") && authUser) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/sign-in",
    "/servers/:path*",
    "/invite/:path*",
    "/api/users/:path*",
    "/api/auth/sign-out",
    "/api/channels/:path*",
    "/api/direct-messages/:path*",
    "/api/livekit/:path*",
    "/api/members/:path*",
    "/api/messages/:path*",
    "/api/profile/:path*",
    "/api/servers/:path*",
  ],
};

// export const config = {
// 	matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
// };
