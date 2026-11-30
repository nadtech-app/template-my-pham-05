import type { Metadata } from "next";
import PageView from "@/components/sites/mypham/PageView";
import { pages, routes } from "@/lib/data";

const articleRoutes = routes.filter((route) => route.split("/").filter(Boolean).length === 1 && pages[route].type === "article");
export const dynamicParams = false;
export function generateStaticParams() { return articleRoutes.map((route) => ({ slug: route.slice(1) })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = pages[`/${(await params).slug}`]; return page ? { title: page.title, description: page.description || undefined } : {}; }
export default async function ArticlePage({ params }: Props) { return <PageView route={`/${(await params).slug}`} />; }
