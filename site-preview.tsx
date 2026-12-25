export function SitePreviewFrame({ name, site }: { name: string; site: { headline: string; intro: string; services: string[] } }) {
  return <div className="overflow-hidden rounded-2xl border shadow-xl">
    <div className="border-b bg-neutral-100 px-4 py-2 text-sm text-neutral-600">Aperçu du site de {name}</div>
    <div className="space-y-5 bg-white p-8 text-black">
      <h1 className="text-4xl font-bold">{site.headline}</h1><p>{site.intro}</p>
      <ul className="grid gap-3 sm:grid-cols-3">{site.services.map(s => <li key={s} className="rounded-xl bg-blue-50 p-4">{s}</li>)}</ul>
    </div>
  </div>;
}
