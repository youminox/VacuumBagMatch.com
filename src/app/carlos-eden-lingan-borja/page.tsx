import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official publisher ownership, editorial accountability, and direct contact page for ${SITE_DOMAIN}, owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan).`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), legal owner and editorial director of ${SITE_DOMAIN}, the OEM vacuum bag compatibility and cost-per-bag reference.`,
  },
};

export default function OwnerProfilePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Legal Owner & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      knowsAbout: [
        "Vacuum Cleaner Bag OEM Cross-References",
        "Collar Geometry & HEPA Filtration Media",
        "Cost-Per-Bag Pack Comparison",
        "Digital Publishing & E-Commerce Brands",
      ],
    },
  };

  return (
    <div className="pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Variant 3: Signature Hero Aurora Header with Verification Strip */}
      <section className="hero py-14 sm:py-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-sky-200/90">
            <Link href="/" className="hover:text-white transition-colors">
              {SITE_NAME}
            </Link>
            <span>/</span>
            <span className="text-[#6ee7b7]">Official Owner Profile</span>
          </div>

          <div className="mt-5 max-w-3xl">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA{" "}
              <span className="text-gradient block sm:inline">({`Charlie Lingan`})</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Founder, legal proprietor, and editorial director of{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong> — an independent reference built
              to match household and commercial vacuums to exact OEM bag codes, collar seals, and
              true cost-per-bag pack value.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-xs">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6ee7b7]">
                Legal Proprietor
              </p>
              <p className="mt-1 font-display text-sm font-bold text-white">
                CARLOS EDEN LINGAN BORJA
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-xs">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#38bdf8]">
                Governance Framework
              </p>
              <p className="mt-1 font-display text-sm font-bold text-white">
                AdSense · Amazon Associates · E-E-A-T
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-xs">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#fbbf24]">
                Official Contact
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-white">
                <a href={`mailto:${LEGAL_OWNER.email}`} className="hover:text-[#6ee7b7] underline">
                  {LEGAL_OWNER.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap mt-10 space-y-8">
        {/* Top Row (Variant 3): Ownership Identity + Single External Founder Reference */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="card spot p-7 lg:col-span-8">
            <span className="eyebrow">Ownership &amp; Accountability</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#091926]">
              Publisher Identity &amp; Editorial Standards at VacuumBagMatch.com
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155]">
              <p>
                <strong>{SITE_DOMAIN}</strong> is owned and directed by{" "}
                <strong className="text-[#091926]">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                , who holds legal ownership and editorial responsibility for every vacuum bag
                cross-reference, model-plate lookup, and pack-price comparison published across the
                site.
              </p>
              <p>
                Publishing transparent ownership details is a foundational requirement of our
                editorial policy, aligned with <strong>Google AdSense</strong> program standards,
                the <strong>Amazon Associates Operating Agreement</strong>, and Google&apos;s{" "}
                <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
                Trustworthiness) quality criteria. Readers can verify exactly who maintains our
                compatibility tables and contact the publisher directly whenever a manufacturer
                updates a part revision.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#d6e2ee] pt-4 text-xs">
              <Link
                href="/about/"
                className="rounded-full border border-[#cbd5e1] bg-[#f8fbff] px-3.5 py-1.5 font-semibold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
              >
                Verification Methodology
              </Link>
              <Link
                href="/affiliate-disclosure/"
                className="rounded-full border border-[#cbd5e1] bg-[#f8fbff] px-3.5 py-1.5 font-semibold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
              >
                Affiliate Disclosure
              </Link>
              <Link
                href="/privacy-policy/"
                className="rounded-full border border-[#cbd5e1] bg-[#f8fbff] px-3.5 py-1.5 font-semibold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact/"
                className="rounded-full border border-[#cbd5e1] bg-[#f8fbff] px-3.5 py-1.5 font-semibold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
              >
                Legal Notice
              </Link>
            </div>
          </section>

          <aside className="card p-7 lg:col-span-4 bg-gradient-to-br from-[#f0f9ff] to-[#ecfdf5] border-[#bae6fd]">
            <span className="eyebrow">Founder Portal</span>
            <h2 className="mt-3 font-display text-xl font-extrabold text-[#091926]">
              Connect With the Founder Behind VacuumBagMatch.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#334155]">
              If you would like to explore the full publishing portfolio, background, and ongoing
              digital projects led by the owner of VacuumBagMatch.com, you can{" "}
              <a
                href="https://charlielingan.com"
                className="font-bold text-[#0284c7] underline decoration-[#0284c7]/60 underline-offset-4 hover:text-[#0369a1]"
              >
                learn more about Charlie Lingan
              </a>{" "}
              directly on his official personal hub.
            </p>
          </aside>
        </div>

        {/* Middle Full-Width Section (Variant 3): VacuumBagMatch Niche Mission */}
        <section className="card spot p-7 sm:p-8">
          <span className="eyebrow">Niche Utility &amp; Reader Value</span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#091926]">
            Why VacuumBagMatch Cross-Checks Every OEM Bag Code &amp; Collar Latch
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#334155]">
            Vacuum replacement listings are notorious for vague compatibility titles that group
            incompatible canister generations together. A single wrong collar tab — such as
            confusing a blue Miele GN collar with a red FJM dock, mixing up Kenmore Type Q and Type
            C mounts, or ordering a Shop-Vac bag with the wrong inlet port diameter — leads to fine
            dust blowing straight past the seal into the motor housing. VacuumBagMatch.com exists to
            eliminate that guesswork by pairing verified model-plate numbers with clear mismatch
            warnings, filtration media breakdowns, and normalized per-bag pricing across bulk pack
            sizes so households and facility buyers save both time and money.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-4">
              <p className="font-mono text-xs font-bold text-[#0284c7]">01 / OEM PART CODES</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Chassis rating-plate lookups mapped to official Miele, Kenmore, Sebo, Oreck, Kirby,
                and robot dock bag references.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-4">
              <p className="font-mono text-xs font-bold text-[#10b981]">02 / COLLAR GEOMETRY</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Explicit warnings for look-alike cardboard docks, rubber gasket seals, and optical
                sensor slide-cards.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-4">
              <p className="font-mono text-xs font-bold text-[#d97706]">03 / MEDIA FILTRATION</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Honest comparisons of 9-layer OEM fleece, 5-layer melt-blown synthetic HEPA bags,
                and legacy paper options.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-4">
              <p className="font-mono text-xs font-bold text-[#091926]">04 / COST PER BAG</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                True unit-cost calculations across 4-pack, 8-pack, 16-pack, and 25-pack cartons to
                expose misleading box prices.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Split (Variant 3): Business Trajectory + Direct Contact */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-[20px] border border-slate-800 bg-[#091926] p-7 text-slate-200 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#34d399]">
              Business Trajectory &amp; Credentials
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
              Companies &amp; Brands Built by Charlie Lingan: You Minox, Venzzio &amp; Proflimsa
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Charlie Lingan is a digital entrepreneur and brand builder with hands-on experience
              developing specialized online platforms and operating real-world commercial
              enterprises. His business trajectory spans established brands such as{" "}
              <strong className="text-white">You Minox</strong>,{" "}
              <strong className="text-white">Venzzio</strong>, and{" "}
              <strong className="text-white">Proflimsa</strong> — reflecting a consistent focus on
              practical problem-solving, verifiable specifications, and dependable customer service.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-700/80 bg-[#0f2537] p-4">
                <p className="font-display text-base font-bold text-[#38bdf8]">You Minox</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Digital media, technical web products, and reference publishing projects.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700/80 bg-[#0f2537] p-4">
                <p className="font-display text-base font-bold text-[#34d399]">Venzzio</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Brand architecture and e-commerce growth systems built for long-term trust.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700/80 bg-[#0f2537] p-4">
                <p className="font-display text-base font-bold text-[#fbbf24]">Proflimsa</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Commercial service operations grounded in reliability and measurable quality.
                </p>
              </div>
            </div>
          </section>

          <section className="card p-7 lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="eyebrow">Direct Publisher Desk</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#091926]">
                Submit a Vacuum Rating Plate or Contact VacuumBagMatch Directly
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                Have an unlisted canister or upright model number, noticed a revised OEM bag part
                code, or want to discuss editorial corrections, suggestions, or commercial
                partnerships for VacuumBagMatch.com? Send a message directly to Carlos Eden Lingan
                Borja:
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#bae6fd] bg-[#f0f9ff] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
                Official Contact Address
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1.5 inline-block font-display text-xl font-extrabold text-[#091926] underline decoration-[#0284c7] underline-offset-4 hover:text-[#0284c7]"
              >
                info@charlielingan.com
              </a>
              <p className="mt-2 text-xs text-[#475569]">
                Include your vacuum brand and chassis model stamp for faster compatibility
                verification.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
