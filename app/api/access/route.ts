import { NextRequest, NextResponse } from "next/server";
import { readToken } from "../../../lib/token";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!readToken(token)) return new Response("This link is invalid or has expired.", { status: 401 });
  const res = NextResponse.redirect(new URL("/buddy", req.url));
  res.cookies.set("access", token!, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 31536000, path: "/" });
  return res;
}
