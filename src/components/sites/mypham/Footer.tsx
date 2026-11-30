import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/lib/data";

export default function Footer() {
  return <footer className="bg-[#242424] text-stone-200">
    <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 md:grid-cols-3">
      <div><img src={site.logo} alt="NAD Technologies" className="mb-4 h-14 w-auto brightness-0 invert" /><p className="max-w-sm text-sm leading-7 text-stone-300">Đồng hành cùng thương hiệu của bạn trên hành trình phát triển sản phẩm mỹ phẩm chất lượng.</p></div>
      <div><h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Liên hệ</h2><p className="mb-3 flex gap-3 text-sm"><MapPin size={18} className="shrink-0 text-pink-400" />{site.address}</p><p className="mb-3 flex gap-3 text-sm"><Phone size={18} className="shrink-0 text-pink-400" /><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p><p className="flex gap-3 text-sm"><Mail size={18} className="shrink-0 text-pink-400" /><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
      <div><h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Thông tin</h2><div className="flex flex-col gap-3 text-sm"><Link href="/gioi-thieu">Giới thiệu</Link><Link href="/san-pham">Sản phẩm gia công</Link><Link href="/tin-tuc">Tin tức</Link><Link href="/lien-he">Liên hệ</Link></div></div>
    </div>
    <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-stone-400">© NAD Technologies · <a className="text-white underline" href="https://nadtech.app/">Design &amp; development by NAD</a></div>
  </footer>;
}
