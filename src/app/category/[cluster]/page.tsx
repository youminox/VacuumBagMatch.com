import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  const canonical = `${SITE_URL}/category/${def.id}/`;
  return {
    title: `${def.name} — Compatibility & Packs`,
    description: def.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_DOMAIN,
      title: def.name,
      description: def.description,
    },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const allInCluster = getArticlesByCluster(def.id);
  const transactional = allInCluster.filter((a) => a.type === "transactional");
  const informational = allInCluster.filter((a) => a.type === "informational");
  const totalInfoPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  const page1Info = informational.slice(0, INFO_PER_HUB_PAGE);
  const clusterProduct = getClusterAmazonProduct(def.id);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: def.name, item: `${SITE_URL}/category/${def.id}/` },
    ],
  };

  return (
    <div className="wrap py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#091926]">{def.shortName}</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-[#091926] via-[#0f2537] to-[#123149] p-7 text-white sm:p-10">
        <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34d399]">
          {def.eyebrow}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{def.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">{def.description}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded-full bg-white/10 px-3 py-1">
            {transactional.length} OEM vs Compatible Comparisons
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1">
            {informational.length} Model-Plate &amp; Fit Guides
          </span>
          <Link href="/#finder" className="rounded-full bg-[#10b981] px-3.5 py-1 text-[#052e22]">
            Open Interactive Bag Finder →
          </Link>
        </div>
      </header>

      <AmazonProductCard product={clusterProduct} contextHeading={`Top Verified Pack for ${def.shortName}`} />

      {/* All Transactional Comparisons in this Cluster (Click 2 from Home) */}
      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-extrabold text-[#091926]">
            OEM vs Compatible Bag Comparisons ({transactional.length})
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="card spot flex flex-col overflow-hidden"
              >
                {art.requiresImage && art.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#0f2537]">
                    <img
                      src={art.image}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    Buying Guide · Cost Per Bag
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#091926]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#475569]">{art.metaDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Informational Guides Page 1 + Static HTML Pagination Links (Click 2-3 from Home) */}
      {page1Info.length > 0 && (
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Model-Plate &amp; Compatibility Reference Guides ({informational.length})
            </h2>
            <span className="text-xs font-semibold text-[#64748b]">
              Page 1 of {totalInfoPages}
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page1Info.map((art) => (
              <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                  Model Fit &amp; Collar Guide
                </span>
                <h3 className="mt-1.5 font-display text-sm font-bold text-[#091926]">{art.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">{art.metaDescription}</p>
              </Link>
            ))}
          </div>

          {totalInfoPages > 1 && (
            <nav
              aria-label="Cluster Pagination"
              className="mt-8 flex flex-wrap items-center justify-center gap-2"
            >
              <span className="rounded-xl bg-[#091926] px-3.5 py-2 text-xs font-bold text-white">
                1
              </span>
              {Array.from({ length: totalInfoPages - 1 }, (_, i) => i + 2).map((p) => (
                <Link
                  key={p}
                  href={`/category/${def.id}/page/${p}/`}
                  className="rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-bold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7]"
                >
                  {p}
                </Link>
              ))}
            </nav>
          )}
        </section>
      )}
    </div>
  );
}
