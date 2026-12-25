"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { btn, ContactLinks, ContactPaywallModal } from "@/components/contact";
import { SitePreviewFrame } from "@/components/site-preview";
export default function Preview() {
  const { slug } = useParams<{ slug: string }>();
  const [d, setD] = useState<any>(null);
  const [paid, setPaid] = useState<any>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    fetch("/api/generate-site", { method: "POST", body: JSON.stringify({ slug }) }).then(r => r.json()).then(x => {
      setD(x);
      if (x.lead) localStorage.setItem("draft", JSON.stringify({ slug, name: x.lead.name }));
    });
    const sid = new URLSearchParams(location.search).get("session_id");
    if (!sid) return;
    let tries = 0;
    const t = setInterval(async () => {
      const list = await (await fetch(`/api/contacts?session_id=${encodeURIComponent(sid)}`)).json();
      if (list[0]?.slug === slug) setPaid(list[0]);
      if (list[0] || ++tries > 15) clearInterval(t);
    }, 2000);
    return () => clearInterval(t);
  }, [slug]);
  if (!d) return <p className="p-10">Génération de l’aperçu…</p>;
  if (d.error) return <p className="p-10">{d.error}</p>;
  return <main className="mx-auto max-w-3xl space-y-6 p-6">
    <SitePreviewFrame name={d.lead.name} site={d.site} />
    <p className="rounded-xl border p-4">{d.site.message}</p>
    {paid ? <ContactLinks {...paid} /> : <div className="flex flex-wrap gap-2">
      {([["whatsapp", "WhatsApp"], ["phone", "Téléphone"], ["email", "Email"]] as const).map(([k, label]) =>
        d.channels[k] && <button key={k} className={btn} onClick={() => setOpen(true)}>{label}</button>)}
    </div>}
    {open && <ContactPaywallModal slug={slug} onClose={() => setOpen(false)} />}
  </main>;
}
