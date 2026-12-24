"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Globe } from "@/components/globe";
import { CardDeal } from "@/components/card-deal";
import { StepStack } from "@/components/step-stack";
import { PricingFaq } from "@/components/pricing-faq";
import { BusinessCard, type Business } from "@/components/business-card";
const face = (t: string) => <div className="flex h-full items-end p-6 text-2xl font-bold" style={{ background: "var(--deal-bg, var(--step-bg, #fff))", color: "var(--deal-ink, var(--step-ink, #000))", border: "1px solid #dbe3ff" }}>{t}</div>;
const make = (a: string[]) => a.map(t => ({ label: t, content: face(t) }));
export default function Home() {
  const [city, setCity] = useState("");
  const [list, setList] = useState<Business[]>([]);
  const [msg, setMsg] = useState("");
  const [draft, setDraft] = useState<{ slug: string; name: string } | null>(null);
  useEffect(() => { try { setDraft(JSON.parse(localStorage.getItem("draft") ?? "null")); } catch {} }, []);
  const search = async () => {
    setMsg("Recherche en cours…");
    try {
    const r = await fetch(`/api/search?city=${encodeURIComponent(city)}`);
    const d = await r.json();
    setList(r.ok ? d : []);
    setMsg(!r.ok ? d.error : d.length ? "" : "Aucun résultat. Vérifie l’orthographe exacte de la ville.");
    } catch { setMsg("La recherche a échoué. Réessaie dans un instant."); }
  };
  return <main className="bg-white text-black">
    <nav className="flex justify-between p-5 font-semibold"><span>BuildSell MVP</span><span className="flex gap-4"><Link href="/blog">Blog</Link><Link href="/dashboard">Mes contacts</Link></span></nav>
    <section id="recherche" className="mx-auto max-w-4xl space-y-6 px-6 pt-16 text-center">
      <h1 className="text-5xl font-bold tracking-tight">Crée des sites web avec l’IA <span className="text-[#0a45ff]">qui te rapportent.</span></h1>
      <div className="mx-auto flex max-w-lg gap-2 rounded-2xl border p-2 shadow-lg">
        <input aria-label="Ville" placeholder="Ex. Lyon" value={city} onChange={e => setCity(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} className="min-w-0 flex-1 px-3" />
        <button onClick={search} className="rounded-xl bg-[#0a45ff] px-4 py-3 text-white">Trouver mes clients</button>
      </div>
      <p role="status">{msg}</p>
      <div className="grid gap-3 text-left sm:grid-cols-3">{list.map(b => <BusinessCard key={b.slug} {...b} />)}</div>
    </section>
    <Globe />
    <CardDeal cards={make(["Choisis ta ville", "Repère un commerce", "Génère son site"])} />
    <StepStack marquee="Comment ça marche" steps={make(["1. Cherche", "2. Prévisualise", "3. Contacte"])} />
    <PricingFaq />
    {draft && <Link href={`/preview/${draft.slug}`} className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-2xl border bg-white px-5 py-3 shadow-xl">Reprendre où tu en étais : {draft.name}</Link>}
  </main>;
}
