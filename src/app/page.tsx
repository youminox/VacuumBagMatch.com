import Link from "next/link";
import VacuumBagFinder from "@/components/VacuumBagFinder";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { VACUUM_BAG_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  "Miele GN Blue Collar · 10123210",
  "Miele FJM Red Collar · Compact C1/C2",
  "Kenmore Type Q / C · 53292 HEPA",
  "Sebo Felix 7029ER & Airbelt K/E",
  "Oreck Type CC · CCPK8OH Saniseal",
  "Hoover Type Y / Z · AH10040",
  "Kirby F-Style 204814 Micron Magic",
  "Numatic Henry HepaFlo NVM-1CH",
];

const TICKER_ROW_2 = [
  "Verified Against OEM Parts Manuals",
  "Real Cost-Per-Bag Pack Math",
  "Look-Alike Collar Mismatch Alerts",
  "5-Layer Melt-Blown HEPA vs 2-Ply Paper",
  "Roomba Clean Base & Roborock Docks",
  "Shop-Vac Type F/I & Ridgid VF3502",
  "Zero Guesswork Model-Plate Guides",
];

const HOME_FAQS = [
  {
    q: "How do I find the exact model number on my vacuum cleaner?",
    a: "Most canister vacuums (Miele, Kenmore, Sebo Airbelt, Numatic Henry) print their model and serial number on a silver or white rating plate on the underside of the chassis between the wheels. Upright vacuums (Oreck, Hoover, Sebo Felix, Kirby) place the tag on the lower rear housing behind the floor nozzle or on the underside of the powerhead baseplate. Robot vacuums print separate model numbers underneath the self-empty dock and under the robot dustbin.",
  },
  {
    q: "Why do two vacuum bags look almost identical yet fail to seal?",
    a: "Manufacturers use color-coded plastic collars, offset alignment tabs, and millimeter-specific inlet port diameters to prevent cross-fitting. For example, Miele GN (blue collar, 4.5 L) and FJM (red collar, 3.5 L) share a similar outline, while Kenmore Type Q (53292) fits canisters and Type O (53294) fits uprights. A 2 mm collar mismatch lets fine dust bypass straight into the motor.",
  },
  {
    q: "Are compatible 5-layer synthetic HEPA bags safe to use instead of OEM bags?",
    a: "High-grade 5-layer melt-blown synthetic compatible bags with rigid collars and rubber sealing gaskets filter similarly to OEM cloth bags while dropping cost per bag by 35% to 55%. However, avoid thin generic 2-ply paper bags or loose-fitting collars on Miele, Sebo, and Roomba docks where collar seal precision protects the motor and optical sensors.",
  },
  {
    q: "How much can I save by switching from retail 4-packs to multipack boxes?",
    a: "Retail 3-pack and 4-pack boxes often cost $5.00 to $6.65 per bag. Moving to an OEM 8-pack or 16-pack XL box typically cuts per-bag spend by 20% to 32%, while verified 12-pack to 16-pack synthetic HEPA boxes bring per-bag costs down to $1.25 to $2.00—saving households with shedding pets $35 to $75 every year.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY transactional articles with verified local .webp < 100 KB images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Manufacturer-verified vacuum bag compatibility finder, model-plate lookup directory, and cost-per-bag pack comparator.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + LIVE VACUUM BAG COMPATIBILITY FINDER (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#6ee7b7] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Manufacturer-Verified OEM References · Live Cost-Per-Bag Math
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Match the Exact Bag to Your Vacuum.{" "}
              <span className="text-gradient">Stop Buying Wrong Collars.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Enter your vacuum model number to verify the original OEM bag code, avoid look-alike
              collar mismatches, and compare real cost per bag across 4-packs, 8-packs, and HEPA
              multipacks.
            </p>
          </div>

          {/* Interactive Finder + Cost-Per-Bag Calculator */}
          <div className="mt-10">
            <VacuumBagFinder />
          </div>

          {/* Trust & Precision Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "100% Verified", label: "Cross-Checked OEM Specs" },
              { stat: "300 Reviews", label: "OEM vs Compatible Packs" },
              { stat: "1,500 Guides", label: "Model Plate & Collar Fit" },
              { stat: "Up to 55%", label: "Annual $/Bag Pack Savings" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center backdrop-blur-md"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL MARQUEE TICKER (Adapted directly from prunex1.com) */}
      <div className="border-b border-[#d6e2ee] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#091926]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#10b981] to-[#0284c7]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#0284c7]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY VISUAL SECTION: FEATURED BUYING GUIDES WITH REAL <100 KB WEBP PHOTOS ONLY */}
      {photoComparisons.length > 0 && (
        <section id="featured-reviews" className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Tested OEM vs Compatible Comparisons</span>
              <SplitHeading
                text="Featured Vacuum Bag Buying Guides"
                accent={{ text: "with Real Fit Breakdowns", className: "text-[#0284c7]" }}
                className="mt-2 font-display text-3xl font-extrabold text-[#091926] sm:text-4xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-[#475569]">
                Side-by-side OEM vs 5-layer HEPA synthetic reviews with verified collar specs, real
                cost-per-bag pack tables, and direct Amazon US/ES availability.
              </p>
            </div>
            <Link href="/guides/" data-magnetic className="btn btn-ghost text-xs">
              Browse All 300 Comparisons →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
                className="card spot group flex flex-col overflow-hidden"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0f2537]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    OEM vs Compatible · Photo Guide
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#091926] group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-[#091926] group-hover:text-[#0284c7]">
                    Compare packs &amp; $/bag →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. VISUAL TECHNICAL ANATOMY: WHY COLLAR FIT & 5-LAYER FLEECE MATTER */}
      <section className="border-y border-[#d6e2ee] bg-white py-16">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Precision Fit Engineering</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
              3 Technical Checks That Prevent Dust Bypass &amp; Motor Damage
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                badge: "Model Plate Check",
                title: "Read the Chassis Plate, Not the Box Name",
                body: "Marketing names like 'Miele C1' or 'Kenmore 600' span multiple bag collars. The silver rating plate on the underside of the canister or back of the upright lists the exact sub-model code (e.g., SBAN0 vs SCAE0 or 116. vs 125.).",
              },
              {
                step: "02",
                badge: "Collar Geometry",
                title: "Match Collar Color, Tabs & Port Diameter",
                body: "A 2 mm difference in cardboard width, notch spacing, or plastic slide-rail thickness lets fine allergen dust escape into the pre-motor filter—or triggers safety lid interlocks so the bag door refuses to shut.",
              },
              {
                step: "03",
                badge: "Media & Pack Math",
                title: "Compare 5-Layer Synthetic Fleece $/Bag",
                body: "Unlike 2-ply paper bags that clog and lose suction at 40% fill, multi-layer melt-blown synthetic fleece holds airflow to 90% capacity. Buying 8-pack to 16-pack boxes cuts true annual bag cost by up to 55%.",
              },
            ].map((item) => (
              <div
                key={item.step}
                data-reveal
                className="spot rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-extrabold text-[#0284c7]">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#091926] border border-[#d6e2ee]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold text-[#091926]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTEXTUAL AMAZON PRODUCT FEATURE */}
      <div className="wrap pt-8">
        <AmazonProductCard
          product={VACUUM_BAG_CATALOG.MIELE_GN_XL}
          contextHeading="Most-Matched OEM Multipack"
        />
      </div>

      {/* 6. ALL 10 TOPICAL SILOS (CLICK 1 FROM HOME -> ZERO ORPHAN PAGES) */}
      <section className="wrap py-14">
        <div className="max-w-2xl">
          <span className="eyebrow">10 Verified Brand &amp; System Silos</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
            Explore Every Vacuum Bag Compatibility Hub
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Every hub pairs model-plate lookup guides and look-alike collar comparisons with OEM vs
            compatible replacement reviews.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => {
            const counts = clusterCounts.get(c.id) || { trans: 0, info: 0 };
            const total = counts.trans + counts.info;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                data-reveal
                className="card spot group flex flex-col p-5"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                  {c.eyebrow}
                </span>
                <h3 className="mt-1.5 font-display text-base font-extrabold text-[#091926] group-hover:text-[#0284c7]">
                  {c.shortName}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#475569]">
                  {c.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3 text-[11px] font-bold text-[#091926]">
                  <span>{total > 0 ? `${total} guides` : `${c.transactionalTarget + c.informationalTarget} planned`}</span>
                  <span className="text-[#0284c7]">Open Hub →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. FEATURED MODEL-PLATE & COLLAR IDENTIFICATION GUIDES (IMAGELESS, FAST) */}
      {featuredInfo.length > 0 && (
        <section className="wrap py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Model Plates &amp; Look-Alike Warnings</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#091926]">
                Popular Model-Number &amp; Compatibility Guides
              </h2>
            </div>
            <Link href="/guides/" className="text-xs font-bold text-[#0284c7] hover:underline">
              Explore Full 1,800-Guide Directory →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInfo.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="card spot flex flex-col p-5"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                  Technical Compatibility Guide
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#091926]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#475569]">{art.metaDescription}</p>
                <span className="mt-auto pt-3 text-xs font-bold text-[#0284c7]">
                  Read verified guide →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. HOME FAQ ACCORDION */}
      <section className="wrap py-14">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="eyebrow">Quick Answers</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
              Vacuum Bag Compatibility FAQs
            </h2>
          </div>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-[#091926]">
                  <span>{faq.q}</span>
                  <span className="text-lg text-[#0284c7] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#e2e8f0] pt-3 text-sm leading-relaxed text-[#475569]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
