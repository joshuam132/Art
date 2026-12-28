import { createHmac, timingSafeEqual } from "crypto";

function sign(data: string) {
  const secret = process.env.ACCESS_SECRET;
  if (!secret) throw new Error("ACCESS_SECRET is missing");
  return createHmac("sha256", secret).update(data).digest("base64url");
}

export function makeToken(email: string) {
  const data = Buffer.from(JSON.stringify({ email, exp: Date.now() + 365 * 864e5 })).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function readToken(token?: string | null): { email: string } | null {
  const [data, sig] = (token ?? "").split(".");
  if (!data || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(sign(data));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const body = JSON.parse(Buffer.from(data, "base64url").toString());
  return body.exp > Date.now() ? body : null;
}
