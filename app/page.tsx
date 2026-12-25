"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { House as Home_, Route, Tag, User } from "lucide-react";
import { NavBar } from "@/components/navbar";
import VelvetHaze from "@/components/velvet-haze";
import Footer from "@/components/footer";
import { HowItWorks, Features, Logos } from "@/components/sections";
import { Globe } from "@/components/globe";
import { CardDeal } from "@/components/card-deal";
import { StepStack } from "@/components/step-stack";
import { PricingFaq } from "@/components/pricing-faq";
import { BusinessCard, type Business } from "@/components/business-card";
const face = (title: string, text: string) => <div className="flex h-full flex-col justify-end gap-3 p-6 text-left" style={{ background: "var(--deal-bg, var(--step-bg, linear-gradient(150deg,#1b3bb8,#080d28 65%)))", color: "var(--deal-ink, var(--step-ink, #fff))" }}><b className="text-2xl leading-tight">{title}</b><p className="opacity-75">{text}</p></div>;
const make = (a: string[][]) => a.map(([t, d]) => ({ label: `${t}. ${d}`, content: face(t, d) }));
const trades = [["Restaurants", "Une carte et des horaires à mettre en avant."], ["Coiffeurs", "Des prestations à présenter."], ["Boulangeries", "Des spécialités à montrer."], ["Fleuristes", "Des créations à exposer."], ["Garages", "Des services à expliquer."], ["Artisans", "Des réalisations à partager."]];
const steps = [["Cherche", "Une ville suffit."], ["Prévisualise", "Son site et ton message."], ["Débloque", "Paiement unique par contact."], ["Vends", "Tu fixes ton prix."]];
const nav = [{ name: "Accueil", url: "#recherche", icon: Home_ }, { name: "Comment", url: "#comment", icon: Route }, { name: "Tarifs", url: "#tarifs", icon: Tag }, { name: "Contacts", url: "/dashboard", icon: User }];
const logo = <img src="/logo.png" alt="MakeSell" className="h-7 w-auto" />;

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
  return <main className="bg-white text-foreground">
    <NavBar items={nav} />
    <section id="recherche" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#050818] text-center text-white">
      <div className="absolute inset-0"><VelvetHaze height="100%" interactive={false} params={{ inkColor: "#07103a", shadowColor: "#030617", violetColor: "#0a45ff", lavenderColor: "#3560f0", silverColor: "#5277f5", fold: 1.25, shadow: 0.25, vignette: 0.2, emberColor: "#1b35a0" }} /></div>
      <div className="absolute left-4 top-4 rounded-2xl bg-white px-4 py-3">{logo}</div>
      <div className="relative mx-auto max-w-4xl space-y-6 px-6 pt-32">
        <p className="mx-auto w-fit rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm">Commerces trouvés dans OpenStreetMap</p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">Trouve le commerce sans site.<br />
          <span className="relative inline-block italic text-blue-200">Montre-lui le sien.
            <svg aria-hidden="true" viewBox="0 0 400 26" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-5 w-full"><path pathLength="1" className="draw" d="M4 14C90 5 230 4 374 9c16 1 12 9-10 8M40 23c90-7 200-7 290-3" fill="none" stroke="#9be86a" strokeWidth="4" strokeLinecap="round" /></svg>
          </span></h1>
        <p className="text-lg text-blue-100">Tape une ville, choisis un commerce, regarde son aperçu. Tu paies seulement pour le contacter.</p>
        <div className="mx-auto flex max-w-xl gap-2 rounded-2xl bg-white p-2 text-foreground shadow-2xl">
          <input aria-label="Ville" placeholder="Ex. Lyon" value={city} onChange={e => setCity(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} className="min-w-0 flex-1 px-3" />
          <button onClick={search} className="rounded-xl bg-primary px-4 py-3 font-semibold text-white">Trouver des commerces</button>
        </div>
        <p role="status">{msg}</p>
        <div className="grid gap-3 text-left text-foreground sm:grid-cols-3">{list.map(b => <div key={b.slug} className="rounded-2xl bg-white"><BusinessCard {...b} /></div>)}</div>
      </div>
      <div className="relative mt-auto h-[44svh] min-h-[380px] overflow-hidden"><Globe /></div>
    </section>
    <Logos />
    <HowItWorks />
    <div className="bg-[#050818] text-white">
      <h2 className="px-6 pt-10 text-center text-4xl font-bold">Quels commerces chercher ?</h2>
      <CardDeal cards={make(trades)} columns={3} length={3} />
      <StepStack steps={make(steps)} marquee="Comment ça marche" length={3.5} marqueeClassName="text-[16vw] font-bold text-white/10" />
    </div>
    <Features />
    <div id="tarifs"><PricingFaq /></div>
    <Footer />
    {draft && <div className="fixed bottom-24 left-1/2 z-40 flex w-max max-w-[95vw] -translate-x-1/2 items-center gap-4 rounded-2xl border bg-white p-3 shadow-2xl md:bottom-4">
      <div><b>Reprends où tu en étais</b><p className="text-sm text-neutral-500">{draft.name}</p>
        <button className="text-sm underline" onClick={() => { localStorage.removeItem("draft"); setDraft(null); }}>Recommencer</button></div>
      <Link href={`/preview/${draft.slug}`} className="rounded-xl bg-primary px-4 py-3 font-semibold text-white">Reprendre</Link>
    </div>}
  </main>;
}
