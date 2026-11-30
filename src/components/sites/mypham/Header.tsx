"use client";

import Link from "next/link";
import { Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { menu, site } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 shadow-sm backdrop-blur">
    <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-4 lg:px-6">
      <Link href="/" aria-label="NAD Technologies" className="shrink-0"><img src={site.logo} alt="NAD Technologies" className="h-12 w-auto object-contain" /></Link>
      <nav className="hidden items-center gap-6 lg:flex">{menu.map((item) => <div key={item.href} className="group relative py-7"><Link className="text-[13px] font-semibold uppercase tracking-wide text-stone-800 hover:text-pink-700" href={item.href}>{item.title}</Link>{item.children?.length ? <div className="invisible absolute left-0 top-full z-20 min-w-56 rounded-md border border-stone-100 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">{item.children.map((child) => <Link key={child.href} className="block px-3 py-2 text-sm text-stone-700 hover:bg-pink-50 hover:text-pink-700" href={child.href}>{child.title}</Link>)}</div> : null}</div>)}</nav>
      <a className="hidden rounded bg-pink-700 px-4 py-3 text-xs font-bold tracking-wide text-white hover:bg-pink-800 lg:inline-flex" href={`tel:${site.phone}`}>TƯ VẤN: {site.phoneDisplay}</a>
      <button onClick={() => setOpen(!open)} aria-label={open ? "Đóng menu" : "Mở menu"} className="grid size-10 place-items-center text-stone-800 lg:hidden">{open ? <X /> : <MenuIcon />}</button>
    </div>
    {open && <nav className="max-h-[75vh] overflow-auto border-t border-stone-200 bg-white px-5 py-3 lg:hidden">{menu.map((item) => <div key={item.href}><Link onClick={() => setOpen(false)} className="block border-b border-stone-100 py-3 text-sm font-semibold" href={item.href}>{item.title}</Link>{item.children?.map((child) => <Link onClick={() => setOpen(false)} key={child.href} className="block py-2 pl-4 text-sm text-stone-600" href={child.href}>{child.title}</Link>)}</div>)}</nav>}
  </header>;
}
