export async function POST(req: Request) {
  const email = String((await req.formData()).get("email") ?? "").trim().toLowerCase();
  if (!email.includes("@")) return new Response("Enter a valid email", { status: 400 });
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      amount: Number(process.env.PRICE_KES) * 100,
      currency: "KES",
      callback_url: `${process.env.APP_URL}/?paid=1`,
    }),
  });
  const json = await res.json();
    if (!json.status) return new Response(`Payment could not start: ${json.message}`, { status: 502 });
  return Response.redirect(json.data.authorization_url, 303);
}
