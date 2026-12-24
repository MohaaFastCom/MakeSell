import Stripe from "stripe";
import { db, limited, fail } from "@/lib/server";
export async function POST(req: Request) {
  if (limited(req, "pay")) return fail("Patiente une minute.", 429);
  const { slug } = await req.json();
  const { data: l } = await db().from("leads").select("name").eq("slug", String(slug)).single();
  if (!l) return fail("Commerce introuvable.", 404);
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  const session = await new Stripe(process.env.STRIPE_SECRET_KEY!).checkout.sessions.create({
    mode: "payment", metadata: { slug },
    line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: Number(process.env.UNLOCK_PRICE_CENTS ?? 900), product_data: { name: `Contact : ${l.name}` } } }],
    success_url: `${base}/preview/${slug}?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${base}/preview/${slug}`,
  });
  return Response.json({ url: session.url });
}
