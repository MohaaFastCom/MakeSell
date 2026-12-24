"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { btn, ContactLinks } from "@/components/contact";
export default function Dashboard() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("Entre l’email utilisé au paiement.");
  const [leads, setLeads] = useState<any[] | null>(null);
  const sb = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  useEffect(() => {
    const { data } = sb().auth.onAuthStateChange(async (_, s) => {
      if (s) setLeads(await (await fetch("/api/contacts", { headers: { Authorization: `Bearer ${s.access_token}` } })).json());
    });
    return () => data.subscription.unsubscribe();
  }, []);
  const login = async () => {
    const { error } = await sb().auth.signInWithOtp({ email, options: { emailRedirectTo: location.href } });
    setMsg(error ? error.message : "Lien envoyé, vérifie tes emails.");
  };
  return <main className="mx-auto max-w-2xl space-y-4 p-6">
    <h1 className="text-3xl font-bold">Mes contacts débloqués</h1>
    {leads ? leads.map(l => <div key={l.slug} className="space-y-2 rounded-xl border p-4"><b>{l.name}</b><ContactLinks {...l} /></div>)
      : <><p>{msg}</p><input aria-label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="mr-2 rounded-xl border p-3" /><button className={btn} onClick={login}>Recevoir le lien</button></>}
  </main>;
}
