"use client";
export const btn = "rounded-xl bg-[#0a45ff] px-5 py-3 font-semibold text-white";
export function ContactLinks({ phone, email }: { phone?: string; email?: string }) {
  const tel = phone?.split(";")[0].replace(/[^\d+]/g, "");
  return <div className="flex flex-wrap gap-2">
    {tel && /^(\+33|0)[67]/.test(tel) && <a className={btn} href={`https://wa.me/${tel.replace(/^0/, "33").replace("+", "")}`}>WhatsApp</a>}
    {tel && <a className={btn} href={`tel:${tel}`}>Téléphone</a>}
    {email && <a className={btn} href={`mailto:${email}`}>Email</a>}
  </div>;
}
export function ContactPaywallModal({ slug, onClose }: { slug: string; onClose: () => void }) {
  const pay = async () => {
    const d = await (await fetch("/api/checkout", { method: "POST", body: JSON.stringify({ slug }) })).json();
    if (d.url) location.href = d.url; else alert(d.error);
  };
  return <div role="dialog" aria-modal="true" aria-label="Débloquer le contact" className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
    <div className="max-w-sm space-y-4 rounded-2xl bg-white p-6 text-black">
      <h2 className="text-2xl font-bold">Débloque ce contact</h2>
      <p>Paiement unique via Stripe. Les coordonnées apparaissent ensuite ici et dans ton tableau de bord.</p>
      <button autoFocus className={btn} onClick={pay}>Payer et débloquer</button>
      <button className="ml-3 underline" onClick={onClose}>Annuler</button>
    </div>
  </div>;
}
