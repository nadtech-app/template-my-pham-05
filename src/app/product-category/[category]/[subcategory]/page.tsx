import type { Metadata } from "next";
import PageView from "@/components/sites/mypham/PageView";
import { pages, routes } from "@/lib/data";

const categoryRoutes = routes.filter((route) => route.startsWith("/product-category/") && route.split("/").filter(Boolean).length === 3);
export const dynamicParams = false;
export function generateStaticParams() { return categoryRoutes.map((route) => { const [, , category, subcategory] = route.split("/"); return { category, subcategory }; }); }
type Props = { params: Promise<{ category: string; subcategory: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { category, subcategory } = await params; const page = pages[`/product-category/${category}/${subcategory}`]; return page ? { title: page.title, description: page.description || undefined } : {}; }
export default async function CategoryPage({ params }: Props) { const { category, subcategory } = await params; return <PageView route={`/product-category/${category}/${subcategory}`} />; }
