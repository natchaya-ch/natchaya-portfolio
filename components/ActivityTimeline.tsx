"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { activities, roleLabel, type Activity, type ActivityRole } from "@/lib/data";
import { formatRange } from "@/lib/format";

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

/** Clear wording for the link, based on where it goes. */
function linkLabel(url: string) {
  if (url.includes("facebook.com")) return "Facebook post";
  if (url.includes("eventpop.me")) return "Event page";
  if (url.endsWith(".pdf")) return "Faculty newsletter";
  if (url.includes("informatics.buu.ac.th")) return "Faculty news";
  if (url.includes("eastpark.buu.ac.th")) return "EaST Park news";
  return "University news";
}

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

const shortMonth = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const yearOf = (iso: string) => iso.slice(0, 4);

export default function ActivityTimeline() {
  const years = useMemo(() => [...new Set(activities.map((a) => yearOf(a.date)))].sort().reverse(), []);
  const [year, setYear] = useState(years[0]);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const track = useRef<HTMLOListElement>(null);

  // left to right = oldest to newest, like reading a calendar
  const list = useMemo(
    () => activities
      .filter((a) => yearOf(a.date) === year && (filter === "all" || a.role === filter))
      .sort((a, b) => a.date.localeCompare(b.date)),
    [year, filter],
  );

  // start each year at its first item
  useEffect(() => { track.current?.scrollTo({ left: 0 }); }, [year, filter]);

  const inYear = activities.filter((a) => yearOf(a.date) === year);
  const count = (f: Filter) => (f === "all" ? inYear.length : inYear.filter((a) => a.role === f).length);

  const scrollBy = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      {/* year picker */}
      <div role="tablist" aria-label="Year" className="mb-4 flex flex-wrap gap-2">
        {years.map((y) => (
          <button key={y} type="button" role="tab" aria-selected={year === y} onClick={() => setYear(y)}
            className={`h-12 rounded-full px-6 font-display text-xl font-bold transition-colors ${year === y ? "bg-[var(--purple)] text-white" : "border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:border-[var(--purple)] hover:text-[var(--purple)]"}`}>
            {y}
            <span className="ml-2 text-sm font-semibold opacity-70">{activities.filter((a) => yearOf(a.date) === y).length}</span>
          </button>
        ))}
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${filter === f.id ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]" : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--purple)]"}`}>
              {f.label}<span className="opacity-60">{count(f.id)}</span>
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] hover:border-[var(--purple)]" aria-label="Scroll timeline back">←</button>
          <button type="button" onClick={() => scrollBy(1)} className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] hover:border-[var(--purple)]" aria-label="Scroll timeline forward">→</button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--muted)]">No activities with this role in {year}.</p>
      ) : (
        <ol ref={track} tabIndex={0} aria-label={`Activities in ${year}, oldest to newest`}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); scrollBy(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); scrollBy(-1); }
          }}
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 pb-6 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-[var(--purple)] sm:-mx-8 sm:scroll-px-8 sm:px-8">
          {list.map((a, i) => {
            const m = Number(a.date.slice(5, 7)) - 1;
            const newMonth = i === 0 || list[i - 1].date.slice(0, 7) !== a.date.slice(0, 7);
            return (
              <li key={a.title + a.date} className="flex w-[272px] shrink-0 snap-start flex-col sm:w-[304px]">
                {/* month label sits above the axis where a new month starts */}
                <div className="h-10">
                  {newMonth && <span className="inline-flex h-8 items-center rounded-full bg-[var(--foreground)] px-4 font-display text-sm font-bold text-[var(--background)]">{shortMonth[m]} {year}</span>}
                </div>
                {/* the axis: a thick line running through every item, with a node */}
                <div className="relative flex h-8 items-center" aria-hidden="true">
                  <span className={`absolute left-0 right-0 h-1 bg-[var(--purple)] ${i === 0 ? "rounded-l-full" : ""} ${i === list.length - 1 ? "rounded-r-full" : ""}`} />
                  <span className={`relative ml-8 size-5 rounded-full border-4 ring-4 ring-[var(--background)] ${a.role === "participant" ? dot.participant : `border-[var(--background)] ${dot[a.role]}`}`} />
                </div>
                {/* stem from the node down to the card */}
                <span className="ml-[41px] h-6 w-0.5 bg-[var(--foreground)]" aria-hidden="true" />

                <div className="group relative mr-4 flex flex-1 flex-col gap-4 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--purple)] hover:shadow-[0_16px_40px_-24px_var(--purple)] has-[button:focus-visible]:border-[var(--purple)]">
                  <Cover a={a} className="aspect-[16/10] w-full rounded-2xl text-3xl" />
                  <div className="flex flex-1 flex-col">
                    <p className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
                      <span>{formatRange(a.date, a.end)}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badge[a.role]}`}>{roleLabel[a.role]}</span>
                    </p>
                    <h4 className="mt-2 font-display text-lg font-bold leading-snug">
                      {/* the whole card opens the details through this button's ::after */}
                      <button type="button" onClick={() => setOpen(i)} aria-haspopup="dialog"
                        className="text-inherit [text-align:inherit] after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none">
                        {a.title}
                      </button>
                    </h4>
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                      <span className="text-sm font-semibold text-[var(--purple)] group-hover:underline" aria-hidden="true">View details →</span>
                      {a.link && (
                        <a href={a.link} target="_blank" rel="noopener noreferrer"
                          className="relative z-10 ml-auto inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[var(--purple)] px-3 py-1 text-xs font-semibold text-white transition-opacity hover:opacity-85">
                          {linkLabel(a.link)} ↗<span className="sr-only"> (opens in a new tab, about {a.title})</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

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
                {linkLabel(a.link)} ↗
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
