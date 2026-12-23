"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data";
import { OPEN_PROJECT } from "@/lib/sections";

const tabs = [
  { id: "overview", label: "Overview", copy: "Project background, audience, and context will be added here." },
  { id: "problem", label: "Problem", copy: "The problem this project addresses will be documented here." },
  { id: "goals", label: "Goals", copy: "Project goals and success criteria will be added here." },
  { id: "role", label: "My role", copy: "My role, contributions, and collaborators will be described here." },
  { id: "process", label: "Process", copy: "Research, exploration, and design decisions will be documented here." },
  { id: "screens", label: "Screens", copy: "User flow, screens and interface details will be added here." },
  { id: "takeaways", label: "Takeaways", copy: "Reflections and key learnings will be added after the project details are available." },
];

export default function ProjectList() {
  const peek = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [tab, setTab] = useState(tabs[0].id);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (!projects[i]) return;
      setOpen(i);
      setTab(tabs[0].id);
      requestAnimationFrame(() => rows.current[i]?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
    };
    addEventListener(OPEN_PROJECT, onOpen);
    const fromHash = projects.findIndex((p) => `#${p.slug}` === location.hash);
    if (fromHash >= 0) onOpen(new CustomEvent(OPEN_PROJECT, { detail: fromHash }));
    return () => removeEventListener(OPEN_PROJECT, onOpen);
  }, []);

  const loop = () => {
    pos.current.x += (target.current.x - pos.current.x) * 0.18;
    pos.current.y += (target.current.y - pos.current.y) * 0.18;
    if (peek.current) peek.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
    raf.current = requestAnimationFrame(loop);
  };

  const onMove = (e: React.PointerEvent) => {
    target.current = { x: e.clientX + 170, y: e.clientY };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) pos.current = { ...target.current };
  };

  const enter = (i: number, e: React.PointerEvent) => {
    if (hover === null) {
      target.current = pos.current = { x: e.clientX + 170, y: e.clientY };
      cancelAnimationFrame(raf.current);
      loop();
    }
    setHover(i);
  };

  const leave = () => { setHover(null); cancelAnimationFrame(raf.current); };
  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    setTab(tabs[0].id);
    history.replaceState(null, "", open === i ? "#work" : `#${projects[i].slug}`);
  };
  const p = hover !== null && hover !== open ? projects[hover] : null;
  const current = tabs.find((t) => t.id === tab)!;

  return (
    <div onPointerMove={onMove} onPointerLeave={leave} className="border-t border-[var(--foreground)]">
      {projects.map((project, i) => {
        const isOpen = open === i;
        return (
          <div key={project.slug} id={project.slug} ref={(el) => { rows.current[i] = el; }} className="scroll-mt-20 border-b border-[var(--line)]">
            <button type="button" onClick={() => toggle(i)} onPointerEnter={(e) => enter(i, e)} aria-expanded={isOpen} aria-controls={`${project.slug}-panel`} className="project-row group w-full border-0 text-left">
              <span className="font-semibold text-[var(--muted)]">{project.number}</span>
              <span className="font-display text-[clamp(24px,3vw,36px)] font-bold leading-tight tracking-tight">{project.title}</span>
              <span className="hidden text-[15px] text-[var(--muted)] md:block">{project.category}</span>
              <span className="hidden text-[15px] text-[var(--muted)] md:block">{project.year}</span>
              <span className={`text-2xl transition-transform ${isOpen ? "rotate-45 text-[var(--purple)]" : "group-hover:text-[var(--green)]"}`} aria-hidden="true">+</span>
            </button>

            {isOpen && (
              <div id={`${project.slug}-panel`} className="grid gap-8 px-2 pb-8 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className={`project-preview project-preview-${project.tone}`}>
                  <span className="preview-index">{project.number} / 0{projects.length}</span>
                  <span className="preview-label">Project Preview</span>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="tag">{project.status}</span>
                    <span className="rounded-full bg-[var(--soft)] px-2 py-1 text-xs font-semibold text-[var(--purple)]">{project.category}</span>
                  </div>
                  <div role="tablist" aria-label={`${project.title} case study`} className="flex flex-wrap gap-1 border-b border-[var(--line)]">
                    {tabs.map((t) => (
                      <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                        className={`-mb-px h-10 border-b-2 px-2 text-sm font-semibold transition-colors ${tab === t.id ? "border-[var(--purple)] text-[var(--foreground)]" : "border-transparent text-[var(--muted)] hover:text-[var(--purple)]"}`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <p role="tabpanel" className="min-h-24 leading-7 text-[var(--muted)]">{current.copy}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    <button type="button" onClick={() => toggle(i)} className="btn">Close</button>
                    <button type="button" onClick={() => dispatchEvent(new CustomEvent(OPEN_PROJECT, { detail: (i + 1) % projects.length }))} className="btn btn-primary">Next: {projects[(i + 1) % projects.length].title} →</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <div ref={peek} aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-30 hidden aspect-[4/3] w-[288px] items-end rounded-2xl p-4 font-display text-[15px] font-semibold text-white shadow-2xl transition-opacity md:flex ${p ? "opacity-100" : "opacity-0"}`} style={{ background: p?.color }}>
        {p ? `${p.title} · ${p.category}` : ""}
      </div>
    </div>
  );
}
