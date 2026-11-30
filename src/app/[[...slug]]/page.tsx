import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allRoutes, getPage } from "@/lib/site";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(allRoutes).map((r) => ({ slug: r.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function Page({ params }: Props) {
  const page = await getPage((await params).slug);
  if (!page) notFound();
  const html =
    `<script>document.body.className=${JSON.stringify(page.bodyClass)}</script>` +
    `<style>${page.headStyles}</style><main id="main" class="">${page.content}</main>`;
  return <div suppressHydrationWarning style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />;
}
