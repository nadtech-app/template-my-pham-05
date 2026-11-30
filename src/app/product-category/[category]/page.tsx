import type { Metadata } from "next";
import PageView from "@/components/sites/mypham/PageView";
import { pages, routes } from "@/lib/data";

const categoryRoutes = routes.filter((route) => route.startsWith("/product-category/") && route.split("/").filter(Boolean).length === 2);
export const dynamicParams = false;
export function generateStaticParams() { return categoryRoutes.map((route) => ({ category: route.split("/")[2] })); }
type Props = { params: Promise<{ category: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = pages[`/product-category/${(await params).category}`]; return page ? { title: page.title, description: page.description || undefined } : {}; }
export default async function CategoryPage({ params }: Props) { return <PageView route={`/product-category/${(await params).category}`} />; }
