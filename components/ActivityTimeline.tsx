"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { activities, roleLabel, type Activity, type ActivityRole } from "@/lib/data";
import { formatRange, monthKey } from "@/lib/format";

type Filter = "all" | ActivityRole;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "lead", label: "Project lead" },
  { id: "staff", label: "Organising team" },
  { id: "participant", label: "Participant" },
];

const dot: Record<ActivityRole, string> = {
  lead: "bg-[var(--purple)]",
  staff: "bg-[var(--green)]",
  participant: "bg-[var(--card)] border-[var(--muted)]",
};

const tile: Record<ActivityRole, string> = {
  lead: "bg-[var(--purple)] text-white",
  staff: "bg-[var(--green-soft)] text-[var(--green-ink)]",
  participant: "bg-[var(--soft)] text-[var(--purple)]",
};

const badge: Record<ActivityRole, string> = {
  lead: "bg-[var(--purple)] text-white",
  staff: "bg-[var(--green-soft)] text-[var(--green-ink)]",
  participant: "border border-[var(--line)] text-[var(--muted)]",
};

function initials(title: string) {
  return title.replace(/[^A-Za-z0-9#\s]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function Cover({ a, className }: { a: Activity; className: string }) {
  const src = a.images?.[0];
  return (
    <div className={`relative shrink-0 overflow-hidden ${src ? "bg-[var(--line)]" : tile[a.role]} ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-full object-cover" loading="lazy" />
      ) : (
        <span className="grid size-full place-items-center font-display font-bold" aria-hidden="true">{initials(a.title)}</span>
      )}
      {a.images && a.images.length > 1 && (
        <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">{a.images.length} photos</span>
      )}
    </div>
  );
}

export default function ActivityTimeline() {
  const [filter, setFilter] = useState<Filter>("all");
  const [newest, setNewest] = useState(true);
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(
    () => activities
      .filter((a) => filter === "all" || a.role === filter)
      .sort((a, b) => (newest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))),
    [filter, newest],
  );

  const groups = useMemo(() => {
    const out: { month: string; items: { a: Activity; i: number }[] }[] = [];
    list.forEach((a, i) => {
      const m = monthKey(a.date);
      if (out.at(-1)?.month !== m) out.push({ month: m, items: [] });
      out.at(-1)!.items.push({ a, i });
    });
    return out;
  }, [list]);

  const count = (f: Filter) => (f === "all" ? activities.length : activities.filter((a) => a.role === f).length);
  let side = 0; // alternates left/right across the whole list

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 mb-12 flex flex-wrap items-center gap-2 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--background)_92%,transparent)] px-4 py-2 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${filter === f.id ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]" : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--purple)]"}`}>
              {f.label}<span className="opacity-60">{count(f.id)}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setNewest((v) => !v)} className="ml-auto inline-flex h-10 items-center rounded-full px-4 text-sm text-[var(--muted)] hover:text-[var(--purple)]">
          {newest ? "Newest first ↓" : "Oldest first ↑"}
        </button>
      </div>

      <div className="relative">
        {/* the axis: thick, coloured, and it runs the whole length */}
        <span className="absolute bottom-0 left-4 top-0 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[var(--purple)] via-[var(--purple)] to-[var(--green)] md:left-1/2" aria-hidden="true" />

        {groups.map((g) => (
          <section key={g.month} aria-label={g.month} className="relative pb-8">
            <h3 className="relative z-10 mb-8 flex md:justify-center">
              <span className="ml-0 inline-flex h-10 items-center rounded-full bg-[var(--foreground)] px-4 font-display text-base font-bold text-[var(--background)] md:ml-0">{g.month}</span>
            </h3>
            <ol className="flex flex-col gap-8">
              {g.items.map(({ a, i }) => {
                const right = side++ % 2 === 1;
                return (
                  <li key={a.title + a.date} className="relative grid grid-cols-[32px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)]">
                    {/* node on the axis + connector to the card */}
                    <span className={`absolute left-4 top-1/2 z-10 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 ring-4 ring-[var(--background)] md:left-1/2 ${a.role === "participant" ? dot.participant : `border-[var(--background)] ${dot[a.role]}`}`} aria-hidden="true" />
                    <span className={`absolute top-1/2 hidden h-0.5 w-8 bg-[var(--foreground)] md:block ${right ? "left-1/2" : "right-1/2"}`} aria-hidden="true" />
                    <span className="absolute left-4 top-1/2 h-0.5 w-4 bg-[var(--foreground)] md:hidden" aria-hidden="true" />

                    <div className={`group relative col-start-2 flex items-center gap-4 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-4 text-left shadow-[0_1px_0_var(--line)] transition-all hover:-translate-y-0.5 hover:border-[var(--purple)] hover:shadow-[0_16px_40px_-24px_var(--purple)] has-[button:focus-visible]:border-[var(--purple)] ${right ? "md:col-start-3 md:flex-row-reverse md:text-right" : "md:col-start-1"}`}>
                      <Cover a={a} className="size-20 rounded-2xl text-xl sm:size-24 sm:rounded-3xl sm:text-2xl" />
                      <div className="min-w-0 flex-1">
                        <p className={`flex flex-wrap items-center gap-2 text-sm text-[var(--muted)] ${right ? "md:justify-end" : ""}`}>
                          <span>{formatRange(a.date, a.end)}</span>
                          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badge[a.role]}`}>{roleLabel[a.role]}</span>
                          {a.link && (
                            // sits above the card's click area, so it opens the news post directly
                            <a href={a.link} target="_blank" rel="noopener noreferrer"
                              className="relative z-10 inline-flex items-center gap-1 rounded-full border border-[var(--purple)] px-2 py-0.5 text-xs font-semibold text-[var(--purple)] transition-colors hover:bg-[var(--purple)] hover:text-white">
                              News ↗<span className="sr-only"> (opens the news post for {a.title})</span>
                            </a>
                          )}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold leading-snug">
                          {/* the whole card is clickable through this button's ::after */}
                          <button type="button" onClick={() => setOpen(i)} aria-haspopup="dialog"
                            className="text-inherit [text-align:inherit] after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none">
                            {a.title}
                          </button>
                        </h4>
                        <span className="mt-1 block text-sm font-semibold text-[var(--purple)] group-hover:underline" aria-hidden="true">View details →</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <ActivityDialog list={list} index={open} onChange={setOpen} />
    </div>
  );
}

function ActivityDialog({ list, index, onChange }: { list: Activity[]; index: number | null; onChange: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  // photo position, remembered only for the activity it belongs to
  const [pick, setPick] = useState<{ index: number | null; photo: number }>({ index: null, photo: 0 });
  const photo = pick.index === index ? pick.photo : 0;
  const setPhoto = (f: (p: number) => number) => setPick({ index, photo: f(photo) });
  const a = index === null ? null : list[index];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (a && !d.open) d.showModal();
    if (!a && d.open) d.close();
  }, [a]);

  const step = (dir: number) => {
    if (index === null) return;
    onChange((index + dir + list.length) % list.length);
  };

  const photos = a?.images ?? [];

  return (
    <dialog ref={ref} onClose={() => onChange(null)} aria-label={a?.title}
      onClick={(e) => { if (e.target === ref.current) onChange(null); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      }}
      className="m-auto max-h-[92vh] w-[min(880px,94vw)] overflow-y-auto rounded-3xl border border-[var(--line)] bg-[var(--card)] p-0 text-[var(--foreground)] backdrop:bg-black/60 backdrop:backdrop-blur-sm">
      {a && (
        <div>
          <div className="relative">
            {photos.length ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photos[photo]} alt={`${a.title}, photo ${photo + 1} of ${photos.length}`} className="aspect-[16/9] w-full bg-[var(--line)] object-cover" />
            ) : (
              <div className={`grid aspect-[16/7] w-full place-items-center ${tile[a.role]}`}>
                <div className="text-center">
                  <span className="block font-display text-6xl font-bold" aria-hidden="true">{initials(a.title)}</span>
                  <span className="mt-2 block text-sm opacity-80">Photos coming soon</span>
                </div>
              </div>
            )}
            <button type="button" onClick={() => onChange(null)} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-black/60 text-white" aria-label="Close">✕</button>
            {photos.length > 1 && (
              <>
                <button type="button" onClick={() => setPhoto((p) => (p - 1 + photos.length) % photos.length)} className="absolute left-4 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white" aria-label="Previous photo">‹</button>
                <button type="button" onClick={() => setPhoto((p) => (p + 1) % photos.length)} className="absolute right-4 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white" aria-label="Next photo">›</button>
              </>
            )}
          </div>

          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto px-6 pt-4">
              {photos.map((p, i) => (
                <button key={p} type="button" onClick={() => setPhoto(() => i)} aria-label={`Show photo ${i + 1}`} aria-current={i === photo}
                  className={`size-16 shrink-0 overflow-hidden rounded-xl border-2 ${i === photo ? "border-[var(--purple)]" : "border-transparent opacity-70"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="p-6 sm:p-8">
            <p className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badge[a.role]}`}>{roleLabel[a.role]}</span>
              <span>{formatRange(a.date, a.end)}</span>
            </p>
            <h3 className="mt-2 font-display text-[clamp(24px,3vw,36px)] font-bold leading-tight">{a.title}</h3>
            <p className="mt-1 text-[var(--muted)]" lang="th">{a.titleTh}</p>

            <dl className="mt-6 grid gap-4 sm:grid-cols-[120px_minmax(0,1fr)]">
              <dt className="text-sm font-semibold text-[var(--muted)]">My role</dt>
              <dd className="leading-7">{a.detail}</dd>
              <dt className="text-sm font-semibold text-[var(--muted)]">Where</dt>
              <dd className="leading-7">{a.place}</dd>
            </dl>

            {a.link && (
              <a href={a.link} target="_blank" rel="noopener noreferrer" className="btn mt-6 inline-flex">
                Read more about this activity ↗
              </a>
            )}

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
              <button type="button" onClick={() => step(-1)} className="btn">← Previous</button>
              <span className="text-sm text-[var(--muted)]">{(index ?? 0) + 1} / {list.length}</span>
              <button type="button" onClick={() => step(1)} className="btn btn-primary">Next →</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
