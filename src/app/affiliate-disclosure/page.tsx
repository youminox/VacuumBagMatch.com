import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates Operating Agreement disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-extrabold text-[#091926]">
        Amazon Affiliate Disclosure
      </h1>
      <p className="mt-2 text-xs text-[#64748b]">Last Updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334155]">
        <div className="rounded-2xl border border-[#bae6fd] bg-[#f0f9ff] p-5 text-[#091926]">
          <strong>Official Statement:</strong> As an Amazon Associate,{" "}
          <strong>{SITE_DOMAIN}</strong> earns from qualifying purchases.
        </div>

        <p>
          {SITE_DOMAIN}, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location},{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program (United States,{" "}
          <code>amazon.com</code>) and the Amazon EU Associates Programme (Spain/Europe,{" "}
          <code>amazon.es</code>), affiliate advertising programs designed to provide a means for
          sites to earn advertising fees by advertising and linking to Amazon properties.
        </p>

        <p>
          When you click a product comparison button or replacement bag link on {SITE_DOMAIN} (marked
          with <code>rel=&quot;nofollow sponsored&quot;</code>) and make a qualifying purchase on
          Amazon, we may receive a small referral commission at zero additional cost to you.
          Affiliate commissions never influence which OEM or compatible vacuum bags we verify as
          fitting your model.
        </p>
      </div>
    </div>
  );
}
