const features = ["Coordonnées du commerce choisi", "Aperçu de son site", "Message de prospection", "Accès par tableau de bord"];
const faqs = [
  ["Quand est-ce que je paie ?", "Seulement pour contacter un commerce. La recherche et l’aperçu sont gratuits."],
  ["Est-ce un abonnement ?", "Non, un paiement unique par commerce."],
  ["D’où viennent les données ?", "D’OpenStreetMap. Un commerce sans site dans cette base peut en avoir un : vérifie avant de le contacter."],
];
export function PricingFaq() {
  return <section aria-label="Tarifs" className="mx-auto grid max-w-5xl gap-8 px-6 py-20 lg:grid-cols-2">
    <div className="h-fit space-y-6 rounded-3xl border p-8 shadow-xl">
      <h2 className="text-3xl font-bold">Un contact, un prix</h2>
      <p><span className="text-6xl font-semibold">9 €</span> paiement unique</p>
      <ul className="space-y-3">{features.map(f => <li key={f}>✓ {f}</li>)}</ul>
      <a href="#recherche" className="block rounded-xl bg-[#0a45ff] p-3 text-center font-semibold text-white">Chercher un commerce</a>
    </div>
    <div className="space-y-2"><h3>Questions fréquentes</h3>
      {faqs.map(([q, a], i) => <details key={q} open={i === 0} className="rounded-xl bg-neutral-100 p-4"><summary>{q}</summary><p className="pt-2 text-neutral-600">{a}</p></details>)}
    </div>
  </section>;
}
