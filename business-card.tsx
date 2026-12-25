import Link from "next/link";
export type Business = { slug: string; name: string; category: string; city: string };
export function BusinessCard({ slug, name, category, city }: Business) {
  return <Link href={`/preview/${slug}`} className="rounded-2xl border p-4 hover:border-[#0a45ff]"><b>{name}</b><p className="text-sm text-neutral-600">{category}, {city}</p></Link>;
}
