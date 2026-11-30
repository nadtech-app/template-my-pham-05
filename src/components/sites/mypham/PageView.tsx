import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/sites/mypham/ContactForm";
import ProductCard from "@/components/sites/mypham/ProductCard";
import { pages, site, type PageData } from "@/lib/data";

function PageHero({ page }: { page: PageData }) {
  const background = page.type !== "product" && page.hero;
  return <section className="relative isolate overflow-hidden bg-stone-100">
    {background && <img src={background} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
    {background && <div className="absolute inset-0 -z-10 bg-black/45" />}
    <div className={`mx-auto flex min-h-[150px] max-w-[1200px] flex-col justify-center px-5 py-8 ${background ? "text-white" : "text-stone-800"}`}><h1 className="text-2xl font-bold sm:text-3xl">{page.title}</h1><div className="mt-3 flex gap-2 text-xs"><Link href="/">Trang chủ</Link><span>/</span><span>{page.title}</span></div></div>
  </section>;
}

function TextSections({ page }: { page: PageData }) {
  return <div className="mx-auto max-w-[1100px] space-y-10 px-5 py-12">
    {page.sections.map((section, i) => <section key={`${section.title}-${i}`} className="grid items-center gap-7 md:grid-cols-2">
      {section.images[0] && <img src={section.images[0]} alt="" loading="lazy" className="max-h-[420px] w-full rounded object-cover" />}
      <div><h2 className="mb-4 text-xl font-bold text-stone-900">{section.title || page.title}</h2>{section.text.map((text, j) => <p key={j} className="mb-3 text-sm leading-7 text-stone-600">{text}</p>)}{section.links.slice(0, 6).map((link) => <Link key={link.href} className="mr-4 inline-block py-1 text-sm text-pink-700 underline" href={link.href}>{link.title}</Link>)}</div>
    </section>)}
  </div>;
}

export default function PageView({ route }: { route: string }) {
  const page = pages[route];
  if (!page) notFound();
  const cards = page.cards.filter((card) => card.image).slice(0, page.type === "home" ? 12 : 40);
  return <>
    <PageHero page={page} />
    {page.type === "product" && page.hero && <section className="mx-auto grid max-w-[1100px] items-center gap-8 px-5 py-10 md:grid-cols-2"><div className="grid aspect-square place-items-center bg-stone-50"><img src={page.hero} alt={page.title} className="max-h-full w-full object-contain" /></div><div><p className="mb-3 text-xs font-semibold uppercase tracking-widest text-pink-700">Sản phẩm gia công</p><h2 className="mb-5 text-2xl font-bold text-stone-900">{page.title}</h2><Link className="inline-block rounded bg-pink-700 px-6 py-3 text-sm font-semibold text-white" href="/lien-he">Liên hệ tư vấn</Link></div></section>}
    {page.type === "contact" ? <main className="mx-auto grid max-w-[1120px] gap-10 px-5 py-12 lg:grid-cols-2"><div className="space-y-7"><div><h2 className="mb-4 text-xl font-bold">Thông tin liên hệ</h2><p className="text-sm leading-7 text-stone-600">Hãy liên hệ ngay hôm nay để được tư vấn hỗ trợ với chính sách cực tốt.</p></div><p><b>Trụ sở</b><br />{site.address}</p><p><b>Hotline</b><br /><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p><p><b>Email</b><br /><a href={`mailto:${site.email}`}>{site.email}</a></p><iframe title="Bản đồ" src={site.map} loading="lazy" className="h-64 w-full border-0" /></div><ContactForm /></main> : null}
    {page.type === "article" || page.type === "product" ? <main className="mx-auto max-w-[1100px] px-5 py-10"><div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_280px]">{page.body ? <article className="rich-content min-w-0" dangerouslySetInnerHTML={{ __html: page.body }} /> : <TextSections page={page} />}<aside className="space-y-4"><h2 className="font-bold">Sản phẩm gia công</h2><Link className="block text-sm text-pink-700" href="/san-pham">Xem danh mục sản phẩm →</Link><Link className="block text-sm text-pink-700" href="/lien-he">Nhận tư vấn →</Link></aside></div></main> : null}
    {page.type === "about" ? <TextSections page={page} /> : null}
    {page.type === "home" && page.sections.length ? <TextSections page={{ ...page, sections: page.sections.slice(0, 4) }} /> : null}
    {cards.length > 0 && <section className="mx-auto max-w-[1200px] px-5 py-10"><div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-bold text-stone-900">{page.type === "article" || page.type === "author" ? "Bài viết liên quan" : page.type === "home" ? "Sản phẩm nổi bật" : page.type === "listing" && route === "/tin-tuc" ? "Bài viết mới nhất" : "Danh sách sản phẩm"}</h2>{page.type === "home" && <Link className="text-sm text-pink-700" href="/san-pham">Xem tất cả →</Link>}</div><div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{cards.map((item, i) => <ProductCard key={`${item.href}-${i}`} item={item} />)}</div></section>}
    {page.type === "author" && <TextSections page={page} />}
  </>;
}
