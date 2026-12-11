import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, detailing data collection, cookies, Google AdSense, Amazon Associates, and AI chat privacy.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-extrabold text-[#091926]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#64748b]">Last Updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334155]">
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location} (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and protects information when you visit {SITE_URL}.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">1. Information We Collect</h2>
        <p>
          You can browse {SITE_DOMAIN} and use our interactive Vacuum Bag Compatibility Finder
          without creating an account. If you voluntarily use our online Vacuum Bag Fit Assistant
          chat, we store your anonymous browser visitor ID, page URL, and chat messages solely to
          answer your vacuum compatibility questions and improve guide accuracy.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">2. Cookies, Advertising &amp; Affiliate Tracking</h2>
        <p>
          {SITE_DOMAIN} displays advertisements through Google AdSense and participates in the Amazon
          Services LLC Associates Program (and Amazon EU Associates Programme). Third-party vendors,
          including Google and Amazon, use cookies to serve ads or track qualifying affiliate
          referrals based on your visits. You may opt out of personalized Google advertising via
          Google Ads Settings.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">3. Browser Region Detection</h2>
        <p>
          Our site reads your browser timezone and locale locally on your device to route Amazon
          product links to Amazon.com (US) or Amazon.es (Spain/Europe). We do not store precise GPS
          or personal address information.
        </p>

        <h2 className="font-display text-xl font-bold text-[#091926]">4. Contact &amp; Data Requests</h2>
        <p>
          To request access to or deletion of any chat records associated with your session, contact{" "}
          <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
