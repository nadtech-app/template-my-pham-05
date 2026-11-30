import layout from "@/data/layout.json";
import routes from "@/data/routes.json";

export type Page = { route: string; title: string; description: string; bodyClass: string; headStyles: string; content: string };

const SKIP_JS = /flatsome-live-search/; // needs jQuery autocomplete, which the source loads from admin-only bundles
const credit = `<div class="nad-credit" style="text-align:center;padding:12px 0;font-size:13px;background:#000;color:#fff"><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></div>`;

export const site = {
  css: layout.css,
  header: layout.header,
  footer: layout.footer.replace(/<\/footer>\s*$/, `${credit}</footer>`),
  extras: layout.extras,
  // Raw <script> tags run in order while the browser parses the server HTML; every link is a full page load.
  scripts:
    layout.inlineJs.map((s) => `<script>${s}</script>`).join("") +
    layout.js.filter((s) => !SKIP_JS.test(s)).map((s) => `<script src="${s}"></script>`).join(""),
};

export const allRoutes = routes as Record<string, string>;

export async function getPage(slug: string[] = []): Promise<Page | null> {
  const key = allRoutes[slug.length ? `/${slug.map(decodeURIComponent).join("/")}/` : "/"];
  return key ? (await import(`@/data/pages/${key}.json`)).default : null;
}
