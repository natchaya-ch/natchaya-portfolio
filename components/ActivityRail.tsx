"use client";

import Link from "next/link";
import { useRef } from "react";
import { activities, roleLabel } from "@/lib/data";
import { formatDay } from "@/lib/format";

const highlights = [...activities].filter((a) => a.role === "lead").concat(activities.filter((a) => a.role === "staff")).slice(0, 6);

export default function ActivityRail() {
  const rail = useRef<HTMLDivElement>(null);
  const step = (d: number) => {
    const r = rail.current;
    if (!r?.firstElementChild) return;
    const w = (r.firstElementChild as HTMLElement).offsetWidth + 16;
    r.scrollBy({ left: d * w, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-2">
        <Link href="/activity" className="text-sm font-semibold text-[var(--purple)]">See the full timeline ({activities.length}) →</Link>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)]" aria-label="Previous activity">←</button>
          <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)]" aria-label="Next activity">→</button>
        </div>
      </div>
      <div ref={rail} tabIndex={0} aria-label="Activity highlights" onKeyDown={(e) => { if (e.key === "ArrowRight") { step(1); e.preventDefault(); e.stopPropagation(); } if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); e.stopPropagation(); } }} className="grid snap-x snap-mandatory auto-cols-[minmax(280px,360px)] grid-flow-col gap-4 overflow-x-auto pb-2">
        {highlights.map((a) => (
          <article key={a.title} className="flex snap-start flex-col gap-2 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
            <span className={a.role === "lead" ? "self-start rounded-full bg-[var(--soft)] px-2 py-1 text-xs font-semibold text-[var(--purple)]" : "tag"}>{roleLabel[a.role]}</span>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{a.title}</h3>
            <p className="text-sm text-[var(--muted)]">{formatDay(a.date)}</p>
            <p className="mt-2 text-[var(--muted)]">{a.detail}</p>
          </article>
        ))}
      </div>
    </>
  );
}
