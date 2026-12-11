import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const NAV_LINKS = [
  { href: "/#finder", label: "Bag Finder" },
  { href: "/#featured-reviews", label: "Top Comparisons" },
  { href: "/category/miele-vacuum-bags/", label: "Miele" },
  { href: "/category/kenmore-canister-upright-bags/", label: "Kenmore" },
  { href: "/category/robot-vacuum-self-empty-bags/", label: "Robot Docks" },
  { href: "/guides/", label: "All 1,800 Guides" },
  { href: "/about/", label: "Methodology" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#091926]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284c7] to-[#10b981] text-sm font-black text-[#091926] shadow-md">
            VM
          </span>
          <span className="flex flex-col leading-none">
            <span>
              {SITE_NAME}
              <span className="text-[#38bdf8]">.com</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              Verified OEM Bag Fit
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold text-slate-200 transition-colors hover:text-[#34d399]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#finder"
            data-magnetic
            className="rounded-full bg-gradient-to-r from-[#10b981] to-[#34d399] px-4 py-2 font-display text-xs font-extrabold text-[#052e22] shadow-sm transition-transform hover:scale-[1.02]"
          >
            Match My Model
          </Link>
        </div>
      </div>
    </header>
  );
}
