import Link from "next/link";
import type { Card } from "@/lib/data";

export default function ProductCard({ item }: { item: Card }) {
  return <article className="group overflow-hidden rounded border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
    <Link href={item.href} className="block"><div className="aspect-square overflow-hidden bg-stone-50">{item.image && <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]" />}</div><div className="p-4"><h3 className="line-clamp-2 min-h-12 text-sm font-semibold leading-6 text-stone-800">{item.title}</h3>{item.price && <p className="mt-2 text-sm font-bold text-pink-700">{item.price}</p>}</div></Link>
  </article>;
}
