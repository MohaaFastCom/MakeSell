import { createClient } from "@supabase/supabase-js";
export const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const hits = new Map<string, number[]>();
// En mémoire : par instance. TODO : Upstash en production.
export function limited(req: Request, key: string, max = 10) {
  const id = key + req.headers.get("x-forwarded-for");
  const recent = (hits.get(id) ?? []).filter(t => Date.now() - t < 60_000);
  hits.set(id, [...recent, Date.now()]);
  return recent.length >= max;
}
export const fail = (error: string, status = 400) => Response.json({ error }, { status });
