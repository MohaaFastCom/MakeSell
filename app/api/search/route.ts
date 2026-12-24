import { db, limited, fail } from "@/lib/server";
const cache = new Map<string, { at: number; data: unknown }>();
export async function GET(req: Request) {
  if (limited(req, "search")) return fail("Trop de recherches, réessaie dans une minute.", 429);
  const city = (new URL(req.url).searchParams.get("city") ?? "").trim();
  if (!/^[\p{L}' -]{2,60}$/u.test(city)) return fail("Ville invalide.");
  const hit = cache.get(city.toLowerCase());
  if (hit && Date.now() - hit.at < 864e5) return Response.json(hit.data);
  const q = `[out:json][timeout:25];area["name"="${city}"]["boundary"="administrative"]["admin_level"="8"]->.a;(nwr(area.a)["name"]["shop"][!"website"][!"contact:website"];nwr(area.a)["name"]["craft"][!"website"][!"contact:website"];nwr(area.a)["name"]["amenity"~"restaurant|cafe|bar"][!"website"][!"contact:website"];);out tags 200;`;
  const r = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", headers: { "User-Agent": "buildsell-mvp/0.1" }, body: new URLSearchParams({ data: q }) });
  if (!r.ok) return fail("Annuaire indisponible, réessaie.", 502);
  const leads = (await r.json()).elements.map((e: any) => {
    const t = e.tags;
    return { slug: `${e.type}-${e.id}`, name: t.name, category: t.shop ?? t.craft ?? t.amenity, city,
      phone: t.phone ?? t["contact:phone"] ?? t["contact:mobile"] ?? null, email: t.email ?? t["contact:email"] ?? null };
  }).filter((l: any) => l.phone || l.email).slice(0, 24);
  if (leads.length) { const { error } = await db().from("leads").upsert(leads); if (error) return fail("Erreur base de données.", 500); }
  // Liste blanche : aucune coordonnée ne sort d'ici.
  const data = leads.map(({ slug, name, category, city }: any) => ({ slug, name, category, city }));
  cache.set(city.toLowerCase(), { at: Date.now(), data });
  return Response.json(data);
}
