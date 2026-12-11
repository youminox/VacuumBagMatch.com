import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE_DOMAIN}, compatibility tools, and editorial reference guides.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-extrabold text-[#091926]">Terms of Service</h1>
      <p className="mt-2 text-xs text-[#64748b]">Last Updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334155]">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), owned by{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, {LEGAL_OWNER.email}), you
          agree to the following Terms of Service.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">1. Informational &amp; Reference Purpose</h2>
        <p>
          All vacuum bag cross-references, OEM part numbers, collar checks, and cost-per-bag
          estimates are provided for informational purposes. Manufacturers occasionally revise bag
          revisions across production years; always confirm the model plate on your vacuum before
          completing a purchase.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">2. Trademarks &amp; Brand Names</h2>
        <p>
          {SITE_DOMAIN} is an independent compatibility publisher and is not affiliated with,
          sponsored by, or endorsed by Miele, Kenmore, Sebo, Riccar, Simplicity, Oreck, Hoover,
          Eureka, Bissell, Kirby, Electrolux, Aerus, iRobot, Roborock, Shark, Shop-Vac, Ridgid,
          Numatic, or ProTeam. All trademarks belong to their respective owners.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">3. External Merchant Purchases</h2>
        <p>
          Product pricing, pack counts, shipping, returns, and warranties on Amazon.com and Amazon.es
          are controlled exclusively by Amazon and third-party sellers.
        </p>
      </div>
    </div>
  );
}
