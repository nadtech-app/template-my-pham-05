import type { Metadata } from "next";
import PageView from "@/components/sites/mypham/PageView";
import { pages } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(pages).filter((route) => route.startsWith("/author/")).map((route) => ({ slug: route.split("/")[2] })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = pages[`/author/${(await params).slug}`]; return page ? { title: page.title } : {}; }
export default async function AuthorPage({ params }: Props) { return <PageView route={`/author/${(await params).slug}`} />; }
