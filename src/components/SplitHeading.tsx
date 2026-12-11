import type { CSSProperties } from "react";

export default function SplitHeading({
  text,
  accent,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const words = text.trim().split(/\s+/);
  return (
    <Tag className={`split ${className}`}>
      {words.map((w, idx) => (
        <span key={`${w}-${idx}`} style={{ "--i": idx } as CSSProperties} className="mr-[0.26em]">
          {w}
        </span>
      ))}
      {accent && (
        <span
          style={{ "--i": words.length } as CSSProperties}
          className={accent.className || "text-gradient"}
        >
          {accent.text}
        </span>
      )}
    </Tag>
  );
}
