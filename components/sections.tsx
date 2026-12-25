"use client";
import { useState } from "react";
import { ChapterPlayer } from "./ui/chapter-player";
import { LogoMarquee } from "./ui/logo-marquee";
import brands from "./brands.json";

function Net() {
  const p = Array.from({ length: 55 }, (_, i) => [(i * 61.803) % 100, (i * 41.42 + i * i * 7.3) % 100]);
  return <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-blue-300/25">
    {p.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r=".25" fill="currentColor" />
      {p.slice(i + 1).filter(([a, b]) => Math.hypot(a - x, b - y) < 17).map(([a, b]) => <line key={`${a}${b}`} x1={x} y1={y} x2={a} y2={b} stroke="currentColor" strokeWidth=".06" />)}</g>)}
  </svg>;
}

const screens = [["Recherche", "Ville : Lyon"], ["Aperçu", "La Fournée, pain au levain"], ["Message", "Bonjour, je vous montre votre futur site ?"], ["Contact", "WhatsApp, téléphone, email"]];
const chapters = screens.map(([label], i) => ({ label, start: i * 4 }));
export function HowItWorks() {
  const [t, setT] = useState(0);
  return <section id="comment" className="relative overflow-hidden bg-gradient-to-b from-white via-[#1d45d8] via-25% to-[#050818] px-4 pb-24 pt-44 text-center text-white">
    <Net />
    <div className="relative mx-auto max-w-3xl space-y-8">
      <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">De la ville au premier message</h2>
      <ChapterPlayer brand="MakeSell" chapters={chapters} duration={16} onChapterChange={setT} ariaLabel="Démonstration de MakeSell" font="inherit"
        background={["#050818", "#0a1a5c", "#0a45ff", "#8aa8ff", "#eef2ff"]} backgroundRight="#1b35a0" accent="#0a45ff" accentLine="#dbe6ff" tabActive="#050818" tick="rgba(5,8,40,.35)"
        edgeColors={Array.from({ length: 12 }, (_, i) => ["#0a45ff", "#8aa8ff", "#dbe6ff"][i % 3])}>
        <div className="grid h-full place-items-center bg-[#050818] [container-type:inline-size]">
          <p className="max-w-[80%] rounded-2xl bg-white px-[5cqw] py-[3cqw] text-[5cqw] font-bold leading-tight text-[#090d1c]">{screens[t][1]}</p>
        </div>
      </ChapterPlayer>
      <div className="flex items-center justify-between text-sm"><span>Démonstration d’exemple</span><a href="#recherche" className="rounded-full border-2 border-dashed border-white bg-[#050818] px-5 py-3 font-bold">Essayer avec ma ville</a></div>
    </div>
  </section>;
}

export function Logos() {
  return <div className="bg-white py-8 text-center"><p className="text-sm text-neutral-500">Paiements et outils de MakeSell</p><LogoMarquee logos={brands} /></div>;
}

const features = [
  ["L’IA écrit ton message", "Un premier contact prêt à relire et à envoyer.", "Bonjour, j’ai préparé un aperçu de site pour La Fournée. Je vous le montre ?"],
  ["Son site, en aperçu", "Une page à son nom, à montrer avant de vendre.", "lafournee : pain au levain, viennoiseries, commandes"],
  ["Tu vends à ton prix", "Le règlement se convient directement entre le commerce et toi.", "Ton offre : 350 €"],
];
export function Features() {
  return <section className="bg-[#050818]">
    <div className="overflow-hidden pt-10"><div className="relative left-[-25%] h-28 w-[150%] rounded-t-[100%] bg-white shadow-[0_-20px_70px_#3b6bff]" /></div>
    <div className="bg-white px-6 pb-24 text-center">
      <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">Ce que tu as <span className="text-primary">en main</span></h2>
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 text-left md:grid-cols-3">
        {features.map(([title, text, demo]) => <article key={title} className="rounded-3xl bg-[#0a1030] p-4 text-white shadow-2xl">
          <div className="grid h-72 place-items-end overflow-hidden rounded-2xl bg-gradient-to-br from-[#122a8a] to-[#050818] px-8 pt-8">
            <div className="h-full w-full rounded-t-[2.5rem] border-4 border-b-0 border-black bg-white p-5 text-[#090d1c]">
              <div className="mx-auto mb-6 h-5 w-20 rounded-full bg-black" />
              <p className="rounded-2xl bg-primary p-4 text-white">{demo}</p>
              <p className="mt-3 text-center text-xs text-neutral-500">Exemple</p>
            </div>
          </div>
          <h3 className="mt-6 px-2 text-2xl font-bold">{title}</h3><p className="p-2 text-blue-100/70">{text}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
