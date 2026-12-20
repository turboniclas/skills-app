import { NextResponse, type NextRequest } from "next/server";

import { getContainer } from "@/server/container";

/** Target of the magic link in the login e-mail. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (code) {
    const { auth } = await getContainer();
    const { error } = await auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }
  return NextResponse.redirect(new URL("/login?error=link", request.url));
}
