import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All 1,800 Vacuum Bag Compatibility & OEM Comparison Guides",
  description:
    "Browse all 10 verified vacuum bag hubs on VacuumBagMatch.com covering Miele, Kenmore, Sebo, Oreck, Hoover, Kirby, Roomba, Roborock, Shop-Vac, and Henry.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  return (
    <div className="wrap py-12">
      <div className="max-w-3xl">
        <span className="eyebrow">Complete Knowledge Directory</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-[#091926]">
          All Vacuum Bag Compatibility Hubs &amp; Buying Guides
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          Every article on {SITE_DOMAIN} is organized into 10 strict brand and vacuum-system silos
          so you can reach any model-plate guide or OEM vs compatible comparison in two to three
          clicks.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {CLUSTERS.map((c) => {
          const items = getArticlesByCluster(c.id);
          const topTrans = items.filter((i) => i.type === "transactional").slice(0, 4);
          const topInfo = items.filter((i) => i.type === "informational").slice(0, 4);
          return (
            <section
              key={c.id}
              className="rounded-3xl border border-[#cbd5e1] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e8f0] pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
                    {c.eyebrow}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#091926]">
                    {c.name}
                  </h2>
                </div>
                <Link
                  href={`/category/${c.id}/`}
                  className="rounded-xl bg-[#091926] px-4 py-2 text-xs font-bold text-white hover:bg-[#0284c7]"
                >
                  View All {items.length} Guides →
                </Link>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                    Top OEM vs Compatible Comparisons
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {topTrans.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}/`} className="font-semibold text-[#091926] hover:text-[#0284c7]">
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#047857]">
                    Model-Plate &amp; Fit Reference Guides
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {topInfo.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}/`} className="font-semibold text-[#091926] hover:text-[#0284c7]">
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
