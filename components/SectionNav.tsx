"use client";

import { useEffect, useState } from "react";

export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 -mx-4 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--background)_92%,transparent)] px-4 backdrop-blur-md sm:-mx-8 sm:px-8">
      <div className="flex gap-1 overflow-x-auto py-2">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} className={`inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm transition-colors ${active === i.id ? "bg-[var(--purple)] text-white" : "text-[var(--muted)] hover:text-[var(--purple)]"}`}>{i.label}</a>
        ))}
      </div>
    </nav>
  );
}
