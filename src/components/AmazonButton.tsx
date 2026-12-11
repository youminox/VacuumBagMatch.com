"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
  variant?: "primary" | "compact";
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
  variant = "primary",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);
  const storeTag = region === "ES" ? "Amazon.es" : "Amazon.com";

  if (variant === "compact") {
    return (
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored"
        data-magnetic
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] px-3.5 py-2 text-xs font-bold text-[#091926] shadow-xs transition-all hover:brightness-105 ${className}`}
      >
        <span>{label}</span>
        <span className="opacity-70 text-[10px]">({storeTag})</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      data-magnetic
      className={`btn btn-amazon shine text-sm ${className}`}
    >
      <span>{label}</span>
      <span className="rounded-full bg-[#091926]/10 px-2 py-0.5 text-[11px] font-semibold">
        {storeTag}
      </span>
    </a>
  );
}
