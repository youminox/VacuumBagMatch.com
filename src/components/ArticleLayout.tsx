import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Vacuum Bag Compatibility";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Pack & Cost-Per-Bag Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "product-evaluations", label: "OEM & Compatible Replacement Reviews" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (STRICTLY NO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Technical Verification Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Visible Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#475569]">
          <Link href="/" className="hover:text-[#0284c7]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#0284c7]">
            {clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#091926]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Notice Near Top */}
        <div className="mb-6 rounded-xl border border-[#d6e2ee] bg-white px-4 py-2.5 text-xs text-[#475569]">
          <strong className="text-[#091926]">Affiliate &amp; Verification Notice:</strong>{" "}
          {SITE_DOMAIN} verifies bag compatibility using OEM manuals and collar specs. When you
          purchase replacement bags via our Amazon links, we may earn a commission at no extra cost
          to you.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#0284c7] underline">
            Our verification methodology
          </Link>
          .
        </div>

        {/* TEMPLATE HEADER: Variant A (With Photo) vs Variant B (Clean Engineered Typographic Header — NO empty img boxes) */}
        <header
          className={`rounded-3xl border p-6 sm:p-8 ${
            hasRealPhoto
              ? "border-[#cbd5e1] bg-white shadow-sm"
              : "border-[#cbd5e1] bg-gradient-to-br from-[#091926] via-[#0f2537] to-[#123149] text-white shadow-md"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 transition-colors ${
                hasRealPhoto
                  ? "bg-[#e0f2fe] text-[#0369a1] hover:bg-[#bae6fd]"
                  : "bg-white/10 text-[#38bdf8] hover:bg-white/20"
              }`}
            >
              {cluster?.shortName || clusterName}
            </Link>
            <span
              className={`rounded-full px-3 py-1 ${
                hasRealPhoto
                  ? "bg-[#ecfdf5] text-[#047857]"
                  : "bg-[#10b981]/20 text-[#6ee7b7]"
              }`}
            >
              {isTransactional ? "OEM vs Compatible Buyer's Guide" : "Model Fit & Technical Guide"}
            </span>
          </div>

          <h1
            className={`mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#091926]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          <div
            className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs ${
              hasRealPhoto ? "text-[#475569]" : "text-slate-300"
            }`}
          >
            <span>
              By{" "}
              <strong className={hasRealPhoto ? "text-[#091926]" : "text-white"}>
                {SITE_NAME} Technical Team
              </strong>
            </span>
            <span>Reviewed {article.updatedAt}</span>
            <span>{article.readTime}</span>
            <span className="font-mono">{article.wordCount.toLocaleString()} words</span>
          </div>

          {/* Engineered OEM Spec Strip for Imageless Articles (Variant B) */}
          {!hasRealPhoto && article.oemSpecBadge && (
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
              <div className="rounded-xl bg-white/8 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Brand / Line
                </div>
                <div className="mt-0.5 font-display text-xs font-bold text-white">
                  {article.oemSpecBadge.brand}
                </div>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  OEM Reference
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#34d399]">
                  {article.oemSpecBadge.oemCode}
                </div>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Collar / Gasket
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-100">
                  {article.oemSpecBadge.collarSpec}
                </div>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Fit Class
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#38bdf8]">
                  {article.oemSpecBadge.fitClass}
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Direct Answer / Quick Verdict Box (50-60 words for Featured Snippets & AI Overviews) */}
        <section className="mt-7 rounded-2xl border-l-4 border-[#10b981] bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#047857]">
            {isTransactional ? "Quick Verdict & Best Pack Value" : "Direct Technical Answer"}
          </p>
          <p className="mt-2 text-base leading-relaxed text-[#0f172a]">{article.directAnswer}</p>
        </section>

        {/* TRANSACTIONAL ABOVE-THE-FOLD QUICK COMPARISON TABLE */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mt-8">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              {article.comparisonTable.caption || "Quick Pack & Cost-Per-Bag Comparison"}
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[#cbd5e1] bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#091926] text-xs uppercase tracking-wider text-white">
                  <tr>
                    {article.comparisonTable.headers.map((h, i) => (
                      <th key={i} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#f8fbff]" : "bg-white"}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${
                            cIdx === 0
                              ? "font-semibold text-[#091926]"
                              : "text-[#334155]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* REALISTIC < 100 KB WEBP PHOTO — ONLY FOR THE 20 SELECTED TRANSACTIONAL ARTICLES */}
        {hasRealPhoto && article.image && (
          <figure className="mt-8 overflow-hidden rounded-3xl border border-[#cbd5e1] bg-white shadow-md">
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 840}
              height={article.imageHeight || 560}
              loading="eager"
              decoding="async"
              className="h-auto w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] bg-[#f8fbff] px-5 py-3 text-xs text-[#475569]">
              <span>{article.imageAlt || article.title}</span>
              <span className="font-mono text-[11px] font-semibold text-[#0284c7]">
                Verified Fit Reference
              </span>
            </figcaption>
          </figure>
        )}

        {/* Table of Contents (Jump Links for Google SERP Sitelinks) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of Contents"
            className="mt-8 rounded-2xl border border-[#d6e2ee] bg-white p-5 shadow-xs"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              On This Page
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-sm text-[#334155] sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-baseline gap-2 hover:text-[#0284c7] hover:underline"
                  >
                    <span className="font-mono text-xs font-bold text-[#94a3b8]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* TRANSACTIONAL PRODUCT EVALUATIONS (4-6 Concrete Bag Packs with Specs, Pros/Cons & Amazon CTA) */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="product-evaluations" className="mt-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Detailed OEM &amp; Compatible Bag Evaluations
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                className="spot rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e2e8f0] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#091926] px-2.5 py-0.5 font-mono text-xs font-bold text-[#34d399]">
                        #{idx + 1}
                      </span>
                      {prod.badge && (
                        <span className="rounded-full bg-[#e0f2fe] px-3 py-0.5 text-xs font-bold text-[#0369a1]">
                          {prod.badge}
                        </span>
                      )}
                      {prod.costPerBag && (
                        <span className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-xs font-bold text-[#047857]">
                          {prod.costPerBag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#091926]">
                      {prod.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#475569]">
                      Ideal for: <span className="text-[#0f172a]">{prod.bestFor}</span>
                    </p>
                  </div>
                  <AmazonButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    asinUS={prod.asinUS}
                    asinES={prod.asinES}
                    label="Check Price on Amazon"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#334155]">{prod.analysis}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {prod.keySpecs.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="rounded-lg border border-[#d6e2ee] bg-[#f8fbff] px-2.5 py-1 text-xs font-medium text-[#0f172a]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Strengths
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
                      {prod.pros.map((pro, pIdx) => (
                        <li key={pIdx}>+ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Trade-Offs
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
                      {prod.cons.map((con, cIdx) => (
                        <li key={cIdx}>– {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main Editorial Sections (Informational & Transactional) */}
        <div className="mt-10 space-y-9">
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-extrabold text-[#091926]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-[#334155]">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-[#d6e2ee] bg-white p-5 text-sm text-[#1e293b]">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#0284c7]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="mt-4 rounded-2xl border border-amber-300/70 bg-amber-50/75 p-4 text-sm text-amber-950">
                    <strong className="text-xs uppercase tracking-wider text-amber-800">
                      {sec.callout.label}:{" "}
                    </strong>
                    {sec.callout.text}
                  </div>
                )}

                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-[#cbd5e1] bg-white shadow-xs">
                    {sec.table.caption && (
                      <div className="border-b border-[#e2e8f0] bg-[#f8fbff] px-4 py-2.5 text-xs font-bold text-[#091926]">
                        {sec.table.caption}
                      </div>
                    )}
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[#091926] text-xs uppercase tracking-wider text-white">
                        <tr>
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="px-4 py-2.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e2e8f0]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#f8fbff]" : "bg-white"}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 ${
                                  cIdx === 0 ? "font-semibold text-[#091926]" : "text-[#334155]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Contextual Amazon Product Card injected naturally after Section 2 on EVERY Informational page */}
                {!isTransactional && idx === 1 && (
                  <AmazonProductCard
                    product={clusterProduct}
                    contextHeading={`Recommended for ${article.amazonProductFocus}`}
                  />
                )}
              </section>
            );
          })}
        </div>

        {/* Transactional Buyer's Guide Section */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-10 rounded-3xl border border-[#cbd5e1] bg-white p-6 sm:p-8 shadow-xs"
          >
            <span className="eyebrow">Selection Criteria</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#091926]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-[#334155]">
              {article.buyersGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* Fallback Amazon Card if informational had fewer than 2 sections */}
        {!isTransactional && article.sections.length < 2 && (
          <AmazonProductCard
            product={clusterProduct}
            contextHeading={`Recommended for ${article.amazonProductFocus}`}
          />
        )}

        {/* Interactive FAQ Accordion */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-12">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-xs"
                >
                  <summary className="cursor-pointer list-none font-display text-base font-bold text-[#091926] flex items-center justify-between gap-3">
                    <span>{faq.question}</span>
                    <span className="text-[#0284c7] transition-transform group-open:rotate-45 text-lg">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-[#e2e8f0] pt-3 text-sm leading-relaxed text-[#334155]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Author & Verification Box */}
        <section className="mt-12 rounded-2xl border border-[#cbd5e1] bg-[#f8fbff] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                E-E-A-T Verification Standard
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-[#091926]">
                {SITE_NAME} Technical Documentation Team
              </h3>
            </div>
            <Link
              href="/#finder"
              className="rounded-xl bg-[#091926] px-4 py-2 text-xs font-bold text-white hover:bg-[#0284c7]"
            >
              Open Live Bag Finder →
            </Link>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#475569]">
            Every OEM bag reference, collar latch dimension, and pack-size cost breakdown on{" "}
            {SITE_DOMAIN} is cross-checked against manufacturer parts lists and owner manuals so you
            never buy a mismatched look-alike bag.{" "}
            <Link href="/about/" className="font-semibold text-[#0284c7] underline">
              Read how we verify compatibility
            </Link>
            .
          </p>
        </section>

        {/* Related Cluster Interlinking (Zero Orphan Pages) */}
        {relatedArticles.length > 0 && (
          <section className="mt-12 border-t border-[#cbd5e1] pt-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                  Related Compatibility Guides
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#091926]">
                  Continue Exploring {cluster?.shortName || "This Cluster"}
                </h2>
              </div>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#0284c7] hover:underline"
              >
                View Full Cluster Hub →
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot flex flex-col p-5"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    {rel.type === "transactional" ? "OEM vs Compatible Review" : "Model Fit Guide"}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#091926]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">
                    {rel.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
