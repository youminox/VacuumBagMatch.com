import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Editorial Verification Methodology",
  description:
    "How VacuumBagMatch.com verifies OEM vacuum bag part numbers, collar latch dimensions, and cost-per-bag pack comparisons from manufacturer documentation.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">E-E-A-T &amp; Verification Standard</span>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-[#091926]">
        About {SITE_DOMAIN}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#334155]">
        {SITE_DOMAIN} was built to solve one recurring household and commercial frustration: ordering
        replacement vacuum cleaner bags that look right in an online thumbnail yet fail to latch or
        seal once they arrive. Our mission is to provide manufacturer-verified OEM cross-references,
        clear model-plate location instructions, and transparent cost-per-bag pack math.
      </p>

      <section id="methodology" className="mt-10 rounded-3xl border border-[#cbd5e1] bg-white p-7 shadow-xs">
        <h2 className="font-display text-2xl font-extrabold text-[#091926]">
          How We Research &amp; Evaluate Vacuum Bags
        </h2>
        <ol className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155]">
          <li>
            <strong className="text-[#091926]">1. Manufacturer Parts-Manual Verification:</strong>{" "}
            Every vacuum model entry starts with official owner manuals, chassis rating-plate codes
            (such as Miele SBAN0 vs SCAE0 or Kenmore 116. vs 125.), and OEM bag part numbers rather
            than third-party marketplace titles.
          </li>
          <li>
            <strong className="text-[#091926]">2. Collar Geometry &amp; Gasket Checks:</strong>{" "}
            We document collar color codes, locking tab geometry, self-sealing shutter hardware, and
            inlet port diameters to warn buyers away from near-identical references that cause dust
            bypass.
          </li>
          <li>
            <strong className="text-[#091926]">3. Filtration Media Comparison:</strong>{" "}
            We distinguish genuine 9-layer/electrostatic OEM fleece, 5-layer melt-blown synthetic
            HEPA compatible bags, and legacy 2-ply paper bags so allergy households and pet owners
            know how suction holds up past 50% fill.
          </li>
          <li>
            <strong className="text-[#091926]">4. Real Cost-Per-Bag Pack Math:</strong>{" "}
            Rather than comparing box sticker prices, we normalize every pack size (2-pack, 4-pack,
            8-pack, 12-pack, 16-pack, and 25-pack commercial cases) into true dollars per bag and
            annual household cost.
          </li>
        </ol>
      </section>

      <section className="mt-8 rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-6 text-sm text-[#334155]">
        <h2 className="font-display text-xl font-bold text-[#091926]">Ownership &amp; Editorial Independence</h2>
        <p className="mt-2">
          {SITE_DOMAIN} ({SITE_NAME}) is independently owned and operated by{" "}
          <strong className="text-[#091926]">{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          {LEGAL_OWNER.location}. For technical corrections, model-number additions, or editorial
          inquiries, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <div className="mt-4">
          <Link href="/#finder" className="btn btn-primary text-xs">
            Try the Live Vacuum Bag Finder →
          </Link>
        </div>
      </section>
    </div>
  );
}
