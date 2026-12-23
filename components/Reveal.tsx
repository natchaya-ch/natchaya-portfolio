"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Content stays visible in the server HTML; the fade-in only starts once JavaScript runs,
// so nothing is hidden if scripts fail to load.
export default function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pre" | "in">("idle");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setState("pre");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setState("in"); io.disconnect(); } }),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${state === "pre" ? "pre" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
