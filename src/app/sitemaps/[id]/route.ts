import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const ALLOWED_IDS = [
  "pages.xml",
  "transactional.xml",
  "informational-1.xml",
  "informational-2.xml",
  "informational-3.xml",
];

export function generateStaticParams() {
  return ALLOWED_IDS.map((id) => ({ id }));
}

function buildUrlSet(entries: { loc: string; lastmod: string; priority: string }[]): string {
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries.map(
      (e) =>
        `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod><priority>${e.priority}</priority></url>`
    ),
    `</urlset>`,
  ].join("\n");
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const now = new Date().toISOString();

  if (id === "pages.xml") {
    const urls: { loc: string; lastmod: string; priority: string }[] = [
      { loc: `${SITE_URL}/`, lastmod: now, priority: "1.0" },
      { loc: `${SITE_URL}/guides/`, lastmod: now, priority: "0.9" },
      { loc: `${SITE_URL}/about/`, lastmod: now, priority: "0.6" },
      { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod: now, priority: "0.3" },
      { loc: `${SITE_URL}/privacy-policy/`, lastmod: now, priority: "0.3" },
      { loc: `${SITE_URL}/terms-of-service/`, lastmod: now, priority: "0.3" },
      { loc: `${SITE_URL}/contact/`, lastmod: now, priority: "0.4" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: now, priority: "0.6" },
    ];
    for (const c of CLUSTERS) {
      urls.push({ loc: `${SITE_URL}/category/${c.id}/`, lastmod: now, priority: "0.85" });
      const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
      const pages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
      for (let p = 2; p <= pages; p++) {
        urls.push({
          loc: `${SITE_URL}/category/${c.id}/page/${p}/`,
          lastmod: now,
          priority: "0.65",
        });
      }
    }
    return new Response(buildUrlSet(urls), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  const all = getAllArticleIndex();
  if (id === "transactional.xml") {
    const trans = all
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt ? new Date(a.updatedAt).toISOString() : now,
        priority: a.requiresImage ? "0.9" : "0.85",
      }));
    return new Response(buildUrlSet(trans), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  const infos = all.filter((a) => a.type === "informational");
  const chunkIndex =
    id === "informational-1.xml" ? 0 : id === "informational-2.xml" ? 1 : id === "informational-3.xml" ? 2 : -1;

  if (chunkIndex === -1) {
    return new Response("Not Found", { status: 404 });
  }

  const start = chunkIndex * 500;
  const slice = infos.slice(start, start + 500).map((a) => ({
    loc: `${SITE_URL}/${a.slug}/`,
    lastmod: a.updatedAt ? new Date(a.updatedAt).toISOString() : now,
    priority: "0.75",
  }));

  return new Response(buildUrlSet(slice), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
