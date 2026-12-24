import { db, fail } from "@/lib/server";
// Accès : session Stripe (juste après paiement) ou jeton magic link.
export async function GET(req: Request) {
  const s = db();
  const sid = new URL(req.url).searchParams.get("session_id");
  const token = req.headers.get("authorization")?.slice(7);
  let q = s.from("unlocks").select("leads(slug,name,city,phone,email)");
  if (sid) q = q.eq("stripe_session_id", sid);
  else {
    const email = token ? (await s.auth.getUser(token)).data.user?.email : null;
    if (!email) return fail("Connexion requise.", 401);
    q = q.eq("email", email.toLowerCase());
  }
  const { data } = await q;
  return Response.json((data ?? []).map((u: any) => u.leads), { headers: { "Cache-Control": "no-store" } });
}
