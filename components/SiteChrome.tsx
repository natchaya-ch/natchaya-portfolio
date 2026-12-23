"use client";

import { useCallback, useEffect, useState } from "react";
import { projects } from "@/lib/data";
import { OPEN_PROJECT, sections, subsections } from "@/lib/sections";

const jumps = [...sections, ...subsections];

/** Sticky top bar: name, the two main sections with scroll-spy, and keyboard shortcuts. */
export default function SiteChrome() {
  const [active, setActive] = useState<string>("");
  const [help, setHelp] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
      const line = innerHeight * 0.35;
      let current = "";
      sections.filter((s) => !s.href).forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      });
      setActive(current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    const page = sections.find((x) => x.id === id && x.href);
    if (page) { location.href = page.href; return; }
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  const onKey = useCallback((e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return;
    if (document.querySelector("dialog[open]")) return; // an activity is open; it handles its own keys
    const k = e.key.toLowerCase();
    if (k === "escape") { setHelp(false); return; }
    if (k === "?") { setHelp((v) => !v); return; }
    if (/^[1-9]$/.test(k) && Number(k) <= projects.length) { setHelp(false); dispatchEvent(new CustomEvent(OPEN_PROJECT, { detail: Number(k) - 1 })); return; }
    const s = jumps.find((x) => x.key.toLowerCase() === k);
    if (s) { setHelp(false); go(s.id); }
  }, []);

  useEffect(() => {
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onKey]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); history.replaceState(null, "", location.pathname); }}
            className="font-display text-lg font-bold tracking-tight">NATCHAYA<span className="text-[var(--purple)]">.</span></a>
          <nav aria-label="Sections" className="flex items-center gap-1">
            {sections.map((s) => (
              <a key={s.id} href={s.href || `#${s.id}`} onClick={(e) => { if (s.href) return; e.preventDefault(); go(s.id); }}
                aria-current={active === s.id ? "true" : undefined}
                className={`flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${active === s.id ? "bg-[var(--foreground)] text-[var(--background)]" : "text-[var(--muted)] hover:text-[var(--purple)]"}`}>
                {s.label}
                <span className={`kbd hidden sm:inline-flex ${active === s.id ? "border-transparent bg-white/15 text-inherit" : ""}`}>{s.key}</span>
              </a>
            ))}
            <button type="button" onClick={() => setHelp(true)} className="ml-2 hidden size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-sm sm:grid" aria-label="Show keyboard shortcuts">?</button>
          </nav>
        </div>
        <div className="absolute bottom-0 left-0 h-0.5 bg-[var(--green)]" style={{ width: `${progress}%` }} aria-hidden="true" />
      </header>

      <div className={`fixed inset-0 z-[70] bg-black/50 transition-opacity ${help ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setHelp(false)} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" aria-hidden={!help} className={`fixed left-1/2 top-1/2 z-[80] w-[min(440px,92vw)] -translate-x-1/2 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 transition-all ${help ? "-translate-y-1/2 opacity-100" : "pointer-events-none -translate-y-[46%] opacity-0"}`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Keyboard shortcuts</h2>
          <button type="button" onClick={() => setHelp(false)} className="grid size-10 place-items-center rounded-full border border-[var(--line)]" aria-label="Close shortcuts">✕</button>
        </div>
        <ul className="text-[15px]">
          {jumps.map((s) => <Row key={s.key} label={`Go to ${s.label}`}><span className="kbd">{s.key}</span></Row>)}
          <Row label={`Open a project (1 to ${projects.length})`}><span className="kbd">1</span> – <span className="kbd">{projects.length}</span></Row>
          <Row label="Next or previous activity, when one is open"><span className="kbd">←</span> <span className="kbd">→</span></Row>
          <Row label="Show or close this panel"><span className="kbd">?</span> <span className="kbd">Esc</span></Row>
        </ul>
      </div>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <li className="flex items-center justify-between gap-4 border-b border-[var(--line)] py-2 last:border-0">{label}<span className="shrink-0">{children}</span></li>;
}
