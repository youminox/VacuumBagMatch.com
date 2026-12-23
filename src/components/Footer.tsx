import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#091926] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284c7] to-[#10b981] text-xs font-black text-[#091926]">
                VM
              </span>
              {SITE_DOMAIN}
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Independent vacuum bag compatibility cross-reference, model-plate identification
              directory, and cost-per-bag pack calculator verified against manufacturer manuals.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-white underline decoration-[#34d399]/70 underline-offset-4 transition-colors hover:text-[#34d399]"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              . Contact:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#38bdf8] hover:underline">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              10 Vacuum Bag Compatibility Hubs
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.id}/`}
                    className="text-slate-400 transition-colors hover:text-[#34d399]"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Trust, Methodology &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/about/" className="text-slate-400 hover:text-[#34d399]">
                  About Us &amp; Editorial Methodology
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="text-slate-400 hover:text-[#34d399]">
                  Full 1,800-Guide Directory
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="text-slate-400 hover:text-[#34d399]">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="text-slate-400 hover:text-[#34d399]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="text-slate-400 hover:text-[#34d399]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-slate-400 hover:text-[#34d399]">
                  Legal Notice &amp; Contact
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="text-slate-400 hover:text-[#34d399]">
                  Owner &amp; Publisher Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_NAME} ({SITE_DOMAIN}). All rights reserved. All
            manufacturer names and OEM part numbers are used strictly for compatibility reference.
          </p>
          <p>
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
