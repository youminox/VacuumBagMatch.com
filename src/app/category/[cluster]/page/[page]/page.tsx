import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
    const totalPages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
    for (let p = 2; p <= totalPages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: `${def.shortName} Guides — Page ${page}`,
    description: `${def.description} (Archive page ${page}).`,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/page/${page}/` },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const def = getClusterById(cluster);
  const pageNum = Number(page);
  if (!def || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const informational = getArticlesByCluster(def.id).filter((a) => a.type === "informational");
  const totalPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * INFO_PER_HUB_PAGE;
  const slice = informational.slice(start, start + INFO_PER_HUB_PAGE);

  return (
    <div className="wrap py-10">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${def.id}/`} className="hover:text-[#0284c7]">
          {def.shortName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#091926]">Page {pageNum}</span>
      </nav>

      <h1 className="font-display text-3xl font-extrabold text-[#091926]">
        {def.name} — Page {pageNum} of {totalPages}
      </h1>
      <p className="mt-2 text-sm text-[#475569]">{def.description}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
              Model Fit &amp; Collar Guide
            </span>
            <h2 className="mt-1.5 font-display text-sm font-bold text-[#091926]">{art.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav
        aria-label="Cluster Pagination"
        className="mt-10 flex flex-wrap items-center justify-center gap-2"
      >
        <Link
          href={`/category/${def.id}/`}
          className="rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-bold text-[#091926] hover:border-[#0284c7]"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
          p === pageNum ? (
            <span key={p} className="rounded-xl bg-[#091926] px-3.5 py-2 text-xs font-bold text-white">
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={`/category/${def.id}/page/${p}/`}
              className="rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-bold text-[#091926] hover:border-[#0284c7]"
            >
              {p}
            </Link>
          )
        )}
      </nav>
    </div>
  );
}
