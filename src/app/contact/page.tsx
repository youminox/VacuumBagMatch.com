import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership details and editorial contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">Legal Notice &amp; Support</span>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-[#091926]">
        Legal Notice &amp; Contact
      </h1>

      <div className="mt-6 rounded-3xl border border-[#cbd5e1] bg-white p-7 shadow-xs space-y-4 text-sm text-[#334155]">
        <p>
          <strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Legal Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Domicile:</strong> {LEGAL_OWNER.location}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
        <p className="pt-2 border-t border-[#e2e8f0]">
          Have a hard-to-find vacuum model number, an updated OEM part revision, or a compatibility
          question? Send us the exact text from your vacuum&apos;s rating plate at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or ask our live Vacuum Bag Fit Assistant in the bottom-right corner of any page.
        </p>
      </div>
    </div>
  );
}
