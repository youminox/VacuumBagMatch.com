"use client";

import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  contextHeading?: string;
}

export default function AmazonProductCard({
  product,
  contextHeading,
}: AmazonProductCardProps) {
  return (
    <aside
      className="spot my-8 rounded-2xl border border-[#cbd5e1] bg-gradient-to-br from-white via-[#f8fbff] to-[#eef6fd] p-6 shadow-sm"
      aria-label={`Recommended replacement bags: ${product.title}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#091926] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34d399]">
              {product.badge}
            </span>
            {contextHeading && (
              <span className="text-xs font-semibold text-[#0284c7]">
                {contextHeading}
              </span>
            )}
            {product.estimatedPrice && (
              <span className="rounded-full border border-[#cbd5e1] bg-white px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0f172a]">
                Typical range: {product.estimatedPrice}
              </span>
            )}
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#091926]">
            {product.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
            {product.subtitle}
          </p>
        </div>
        <div className="shrink-0">
          <AmazonButton
            queryUS={product.queryUS}
            queryES={product.queryES}
            asinUS={product.asinUS}
            asinES={product.asinES}
            label={product.ctaLabel}
          />
        </div>
      </div>

      <ul className="mt-4 grid gap-2 border-t border-[#d6e2ee] pt-4 text-xs text-[#334155] sm:grid-cols-3">
        {product.features.map((feat, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10b981]/15 text-[10px] font-bold text-[#047857]">
              ✓
            </span>
            <span>{feat}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-[#64748b]">
        Affiliate link disclosure: As an Amazon Associate, VacuumBagMatch.com earns from qualifying
        purchases at no extra cost to you.
      </p>
    </aside>
  );
}
