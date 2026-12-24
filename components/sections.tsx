"use client";
import { useState } from "react";

function Net() {
  const p = Array.from({ length: 55 }, (_, i) => [(i * 61.803) % 100, (i * 41.42 + i * i * 7.3) % 100]);
  return <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-blue-300/25">
    {p.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r=".25" fill="currentColor" />
      {p.slice(i + 1).filter(([a, b]) => Math.hypot(a - x, b - y) < 17).map(([a, b]) => <line key={`${a}${b}`} x1={x} y1={y} x2={a} y2={b} stroke="currentColor" strokeWidth=".06" />)}</g>)}
  </svg>;
}

const tabs = [
  ["Tu cherches", "Tape une ville. La liste montre les commerces sans site renseigné.", "Ville : Lyon"],
  ["Tu prévisualises", "L’IA rédige une page à son nom et un premier message.", "La Fournée, à Lyon"],
  ["Tu contactes", "Tu débloques ses coordonnées, puis tu proposes ton prix.", "WhatsApp, téléphone, email"],
];
export function HowItWorks() {
  const [t, setT] = useState(0);
  return <section id="comment" className="relative overflow-hidden bg-gradient-to-b from-white via-[#1d45d8] via-25% to-[#050818] px-6 pb-24 pt-44 text-center text-white">
    <Net />
    <div className="relative mx-auto max-w-4xl space-y-8">
      <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">De la ville au premier message</h2>
      <div className="grid grid-cols-3 gap-2">{tabs.map(([n], i) => <button key={n} aria-pressed={t === i} onClick={() => setT(i)} className={`border-t-4 pt-3 font-semibold ${t === i ? "border-blue-400" : "border-white/20 text-white/50"}`}>{n}</button>)}</div>
      <div className="rounded-3xl bg-gradient-to-b from-white to-blue-200 p-8 text-[#090d1c] shadow-2xl sm:p-14">
        <p className="ml-auto w-fit rounded-full bg-neutral-200 px-3 py-1 text-xs">Exemple</p>
        <p className="mx-auto my-8 max-w-md rounded-2xl bg-white p-5 text-2xl font-bold shadow-xl">{tabs[t][2]}</p>
        <p className="text-lg">{tabs[t][1]}</p>
      </div>
    </div>
  </section>;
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
