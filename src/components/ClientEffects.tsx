"use client";

import { useEffect } from "react";

/**
 * 60fps GPU-accelerated page effects inspired by prunex1.com:
 * - IntersectionObserver reveal for [data-reveal] and .split headings
 * - Cursor spotlight tracking for .spot cards
 * - Subtle magnetic hover translation for [data-magnetic] buttons
 */
export default function ClientEffects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      document
        .querySelectorAll("[data-reveal]:not(.is-in), .split:not(.is-in)")
        .forEach((el) => io.observe(el));
    };
    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let magnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const spotEl = target?.closest?.(".spot") as HTMLElement | null;
      if (spotEl) {
        const r = spotEl.getBoundingClientRect();
        spotEl.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spotEl.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!fine) return;
      const magEl = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (magnet && magnet !== magEl) {
        magnet.style.transform = "";
        magnet = null;
      }
      if (magEl) {
        const r = magEl.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        magEl.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
        magnet = magEl;
      }
    };

    const onLeave = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
