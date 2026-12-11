"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FINDER_BRANDS, VACUUM_MODELS, type VacuumModelSpec } from "@/lib/vacuum-models";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

const QUICK_PICKS = [
  { label: "Miele Complete C3", id: "miele-complete-c3" },
  { label: "Kenmore 81615 (600)", id: "kenmore-600-81615" },
  { label: "Sebo Felix / Dart", id: "sebo-felix-dart" },
  { label: "Oreck XL2100RHS", id: "oreck-xl-commercial" },
  { label: "Roomba j7+ / i7+", id: "roomba-clean-base-ij" },
  { label: "Numatic Henry 160", id: "numatic-henry-160-200" },
];

export default function VacuumBagFinder() {
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string>(VACUUM_MODELS[0].id);
  const [bagsPerYear, setBagsPerYear] = useState<number>(12);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VACUUM_MODELS.filter((m) => {
      if (brandFilter !== "All" && m.brand !== brandFilter) return false;
      if (!q) return true;
      const haystack = [
        m.brand,
        m.modelNumber,
        m.seriesName,
        m.oemBagCode,
        m.oemPartNumber,
        ...m.aliases,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, brandFilter]);

  const activeModel: VacuumModelSpec = useMemo(() => {
    const inFiltered = filteredModels.find((m) => m.id === selectedId);
    if (inFiltered) return inFiltered;
    if (filteredModels.length > 0) return filteredModels[0];
    return VACUUM_MODELS.find((m) => m.id === selectedId) || VACUUM_MODELS[0];
  }, [filteredModels, selectedId]);

  const sortedPacks = useMemo(() => {
    return activeModel.packOptions.map((pack) => {
      const costPerBag = pack.typicalPriceUsd / pack.bagCount;
      const annualCost = costPerBag * bagsPerYear;
      return { ...pack, costPerBag, annualCost };
    });
  }, [activeModel, bagsPerYear]);

  const cheapestBag = Math.min(...sortedPacks.map((p) => p.costPerBag));
  const highestBag = Math.max(...sortedPacks.map((p) => p.costPerBag));
  const annualSavings = Math.max(0, (highestBag - cheapestBag) * bagsPerYear);

  return (
    <section
      id="finder"
      aria-label="Vacuum Bag Compatibility Finder and Cost Per Bag Calculator"
      className="rounded-3xl border border-white/15 bg-white text-[#0f172a] shadow-2xl"
    >
      {/* Top Search & Brand Filter Bar */}
      <div className="border-b border-[#d6e2ee] bg-[#f8fbff] p-5 sm:p-7 rounded-t-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#091926] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34d399]">
              Manufacturer-Verified Database
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#091926] sm:text-3xl">
              Vacuum Model Bag Finder &amp; Cost-Per-Bag Calculator
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              openChat(
                query
                  ? `Help me verify the exact replacement bag for vacuum model: ${query}`
                  : "My vacuum model isn't listed—how do I find the exact OEM bag reference?"
              )
            }
            className="rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7]"
          >
            Model Not Listed? Ask Fit AI →
          </button>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <label htmlFor="vacuum-model-search" className="sr-only">
              Type your vacuum model number or OEM bag code
            </label>
            <input
              id="vacuum-model-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your vacuum model (e.g. Complete C3, 81615, Felix, XL2100RHS, j7+, HVR160, VF3502)..."
              className="w-full rounded-2xl border-2 border-[#cbd5e1] bg-white px-4 py-3.5 font-sans text-sm font-medium text-[#091926] shadow-xs outline-none transition-colors focus:border-[#0284c7]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Clear
              </button>
            )}
          </div>

          <div className="lg:col-span-5">
            <label htmlFor="vacuum-model-select" className="sr-only">
              Select verified vacuum model
            </label>
            <select
              id="vacuum-model-select"
              value={activeModel.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#cbd5e1] bg-white px-4 py-3.5 text-sm font-semibold text-[#091926] outline-none focus:border-[#0284c7]"
            >
              {(filteredModels.length > 0 ? filteredModels : VACUUM_MODELS).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.brand} — {m.modelNumber} ({m.oemBagCode})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand Filter Pills & Quick Picks */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBrandFilter("All")}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              brandFilter === "All"
                ? "bg-[#091926] text-white"
                : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#0284c7]"
            }`}
          >
            All Brands ({VACUUM_MODELS.length})
          </button>
          {FINDER_BRANDS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrandFilter(b)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                brandFilter === b
                  ? "bg-[#0284c7] text-white"
                  : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#0284c7]"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#64748b]">
          <span className="font-semibold uppercase tracking-wide">Popular lookups:</span>
          {QUICK_PICKS.map((qp) => (
            <button
              key={qp.id}
              type="button"
              onClick={() => {
                setBrandFilter("All");
                setQuery("");
                setSelectedId(qp.id);
              }}
              className="underline decoration-slate-300 underline-offset-2 hover:text-[#0284c7]"
            >
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Verified Match Output + Live Pack Cost-Per-Bag Comparator */}
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
        {/* Left: OEM Verification Card */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#bae6fd] bg-gradient-to-br from-[#f0f9ff] to-white p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#10b981]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                ✓ Verified OEM Equivalence
              </span>
              <span className="text-xs font-semibold text-[#64748b]">{activeModel.vacuumType}</span>
            </div>
            <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#091926]">
              {activeModel.brand} {activeModel.modelNumber}
            </h3>
            <p className="text-xs text-[#475569]">{activeModel.seriesName}</p>

            <dl className="mt-4 space-y-2.5 border-t border-[#d6e2ee] pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="font-semibold text-[#64748b]">Exact Bag Style</dt>
                <dd className="font-mono font-bold text-[#0284c7] text-right">{activeModel.oemBagCode}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-semibold text-[#64748b]">OEM Part #</dt>
                <dd className="font-mono font-semibold text-[#091926] text-right">{activeModel.oemPartNumber}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-semibold text-[#64748b]">Collar &amp; Seal</dt>
                <dd className="font-medium text-[#091926] text-right">{activeModel.collarColorOrStyle}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-semibold text-[#64748b]">Capacity</dt>
                <dd className="font-mono font-medium text-[#091926] text-right">{activeModel.bagCapacityLiters}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-amber-300/80 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-950">
            <p className="font-bold uppercase tracking-wider text-amber-800">
              ⚠ Look-Alike Mismatch Warning
            </p>
            <p className="mt-1">{activeModel.lookAlikeWarning}</p>
          </div>

          <div className="rounded-2xl border border-[#d6e2ee] bg-[#f8fafc] p-4 text-xs leading-relaxed text-[#334155]">
            <p className="font-bold uppercase tracking-wider text-[#091926]">
              Where to Verify Your Model Plate
            </p>
            <p className="mt-1">{activeModel.modelPlateLocation}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link
                href={`/${activeModel.relatedGuideSlug}/`}
                className="font-bold text-[#0284c7] hover:underline"
              >
                Read OEM vs Compatible Review →
              </Link>
              <Link
                href={`/category/${activeModel.clusterId}/`}
                className="font-semibold text-[#475569] hover:text-[#091926]"
              >
                Open Brand Hub →
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Pack Size Cost-Per-Bag Calculator */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#091926]">
                  Cost Per Bag by Pack Size (OEM vs Compatible)
                </h3>
                <p className="text-xs text-[#475569]">
                  Adjust your household usage rate to see exact annual bag spend across pack sizes.
                </p>
              </div>
              <div className="rounded-xl bg-[#091926] px-3.5 py-2 text-right text-white">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Max Annual Savings
                </div>
                <div className="font-mono text-base font-extrabold text-[#34d399]">
                  ${annualSavings.toFixed(2)}/yr
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#d6e2ee] bg-white p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#091926]">
                <label htmlFor="bags-per-year">
                  Estimated Bag Changes Per Year:{" "}
                  <span className="font-mono text-[#0284c7]">{bagsPerYear} bags/yr</span>
                </label>
                <span className="text-[11px] font-normal text-[#64748b]">
                  {bagsPerYear <= 6
                    ? "Light / small apt"
                    : bagsPerYear <= 14
                    ? "Average home"
                    : "Heavy / shedding pets"}
                </span>
              </div>
              <input
                id="bags-per-year"
                type="range"
                min={4}
                max={36}
                step={2}
                value={bagsPerYear}
                onChange={(e) => setBagsPerYear(Number(e.target.value))}
                className="mt-2 w-full accent-[#0284c7]"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-[#64748b]">
                <span>4/yr</span>
                <span>12/yr (1/mo)</span>
                <span>24/yr (Pets)</span>
                <span>36/yr (Commercial)</span>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {sortedPacks.map((pack) => {
                const isBestCost = Math.abs(pack.costPerBag - cheapestBag) < 0.005;
                return (
                  <div
                    key={pack.label}
                    className={`rounded-2xl border p-4 transition-all ${
                      isBestCost
                        ? "border-[#10b981] bg-white shadow-sm ring-1 ring-[#10b981]/30"
                        : "border-[#d6e2ee] bg-white"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              pack.tier === "OEM Standard"
                                ? "bg-slate-100 text-slate-700"
                                : pack.tier === "OEM Bulk Value"
                                ? "bg-sky-100 text-sky-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {pack.tier}
                          </span>
                          {isBestCost && (
                            <span className="rounded-full bg-[#10b981] px-2 py-0.5 text-[10px] font-bold text-[#052e22]">
                              Lowest $/Bag
                            </span>
                          )}
                        </div>
                        <h4 className="mt-1.5 font-display text-sm font-bold text-[#091926]">
                          {pack.label}
                        </h4>
                        <p className="text-[11px] text-[#64748b]">
                          {pack.filtration} · {pack.bagCount} bags (~${pack.typicalPriceUsd.toFixed(2)} box)
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-mono text-lg font-extrabold text-[#091926]">
                            ${pack.costPerBag.toFixed(2)}
                            <span className="text-[11px] font-medium text-[#64748b]">/bag</span>
                          </div>
                          <div className="font-mono text-[11px] text-[#475569]">
                            ~${pack.annualCost.toFixed(0)}/yr
                          </div>
                        </div>
                        <AmazonButton
                          variant="compact"
                          queryUS={pack.queryUS}
                          queryES={pack.queryES}
                          label="Check Pack"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-[11px] text-[#64748b]">
            Typical US retail pack prices shown for cost-per-bag comparison. Click any pack to verify
            live Amazon pricing and multipack availability in your region.
          </p>
        </div>
      </div>
    </section>
  );
}
