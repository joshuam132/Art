import { createHmac, timingSafeEqual } from "crypto";
import nodemailer from "nodemailer";
import { makeToken } from "../../../lib/token";

export async function POST(req: Request) {
  const raw = await req.text();
  const expected = Buffer.from(createHmac("sha512", process.env.PAYSTACK_SECRET_KEY!).update(raw).digest("hex"));
  const got = Buffer.from(req.headers.get("x-paystack-signature") ?? "");
  if (got.length !== expected.length || !timingSafeEqual(got, expected))
    return new Response("Bad signature", { status: 401 });

  const { event, data } = JSON.parse(raw);
  if (event !== "charge.success" || data.currency !== "KES" || data.amount < Number(process.env.PRICE_KES) * 100)
    return new Response("Ignored");

  const link = `${process.env.APP_URL}/api/access?token=${makeToken(data.customer.email)}`;
  const mail = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });
  await mail.sendMail({
    from: `Dawati Buddy <${process.env.GMAIL_USER}>`,
    to: data.customer.email,
    subject: "Your Dawati Buddy is ready",
    text: `Asante! Open your buddy here:\n${link}\n\nKeep this email. The link works for one year.`,
  });
  return new Response("OK");
}
