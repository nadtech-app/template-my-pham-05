import pagesJson from "@/data/pages.json";

export type Card = { title: string; href: string; image?: string; price?: string };
export type Section = { title: string; text: string[]; images: string[]; links: Card[] };
export type PageData = { route: string; title: string; description: string; type: string; hero: string; cards: Card[]; sections: Section[]; body: string };
export const pages = pagesJson as Record<string, PageData>;
export const routes = Object.keys(pages).filter((route) => route !== "/");
export const site = {
  name: "NAD Technologies",
  logo: "/images/logo-nature.webp",
  phone: "0859571638",
  phoneDisplay: "0859.571.638",
  email: "nad.duyna@gmail.com",
  address: "NAD Technologies – nadtech.app",
  map: "https://www.google.com/maps?q=10.8760099,106.6060001&output=embed",
};
export const menu = [
  { title: "Trang chủ", href: "/" },
  { title: "Giới thiệu", href: "/gioi-thieu" },
  { title: "Sản phẩm gia công", href: "/san-pham" },
  { title: "Chăm sóc da mặt", href: "/product-category/cham-soc-da-mat", children: routes.filter((r) => r.startsWith("/product-category/cham-soc-da-mat/")).map((r) => ({ title: pages[r].title, href: r })) },
  { title: "Chăm sóc da toàn thân", href: "/product-category/cham-soc-da-toan-than", children: routes.filter((r) => r.startsWith("/product-category/cham-soc-da-toan-than/")).map((r) => ({ title: pages[r].title, href: r })) },
  { title: "Chăm sóc tóc", href: "/product-category/cham-soc-toc", children: routes.filter((r) => r.startsWith("/product-category/cham-soc-toc/")).map((r) => ({ title: pages[r].title, href: r })) },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Liên hệ", href: "/lien-he" },
];
