import type { Metadata } from "next";
import PageView from "@/components/sites/mypham/PageView";
import { pages, routes } from "@/lib/data";

const productRoutes = routes.filter((route) => route.startsWith("/san-pham/") && pages[route].type === "product");
export const dynamicParams = false;
export function generateStaticParams() { return productRoutes.map((route) => ({ slug: route.split("/")[2] })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = pages[`/san-pham/${(await params).slug}`]; return page ? { title: page.title, description: page.description || undefined } : {}; }
export default async function ProductPage({ params }: Props) { return <PageView route={`/san-pham/${(await params).slug}`} />; }
