import Stripe from "stripe";
import { db, fail } from "@/lib/server";
export async function POST(req: Request) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature")!, process.env.STRIPE_WEBHOOK_SECRET!); }
  catch { return fail("Signature invalide."); }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object;
    if (s.payment_status === "paid") {
      const { error } = await db().from("unlocks").upsert({ stripe_session_id: s.id, slug: s.metadata!.slug, email: s.customer_details!.email!.toLowerCase() });
      if (error) return fail("Réessayer.", 500);
    }
  }
  return Response.json({ ok: true });
}
