import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-sm font-bold text-[#0284c7]">404 — PAGE NOT FOUND</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-[#091926]">
        We Could Not Find That Vacuum Bag Guide
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[#475569]">
        Use our live Vacuum Model Bag Finder to match your exact OEM reference and pack cost, or
        browse our 10 verified brand hubs.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/#finder" className="btn btn-primary text-sm">
          Open Vacuum Bag Finder
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-sm">
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}
