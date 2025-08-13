import { NextRequest, NextResponse } from "next/server";
const USER = "user"; const PASS = "Jule3fest";
export function middleware(req: NextRequest) {
  const basicAuth = req.headers.get("authorization");
  if (basicAuth) {
    const auth = basicAuth.split(" ")[1];
    const [u, p] = Buffer.from(auth, "base64").toString().split(":");
    if (u === USER && p === PASS) { return NextResponse.next(); }
  }
  return new NextResponse("Authentication required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Secure Area"' } });
}
export const config = { matcher: "/:path*" };