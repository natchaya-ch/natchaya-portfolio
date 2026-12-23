"use client";

import { useRef, useState } from "react";

export default function ProfileCard({ compact = false }: { compact?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const move = (e: React.PointerEvent) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt(`rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`);
  };

  return (
    <div ref={stage} onPointerMove={move} onPointerLeave={() => setTilt("")} className="[perspective:1200px]">
      <div className={`profile-card ${compact ? "compact" : ""}`} style={{ transform: tilt }}>
        {photo && <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${photo})` }} />}
        {photo && <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-black/60" />}
        <div className="relative flex justify-between text-sm opacity-90"><span>Portfolio 2026</span><span>Thailand</span></div>
        <div className="relative">
          <p className={`font-display font-bold leading-none ${compact ? "text-4xl" : "text-[clamp(34px,4vw,52px)]"}`}>Natchaya</p>
          <p className="mb-4 mt-2 opacity-90">UX/UI · Web · Educational Design</p>
          <label htmlFor="photo" className="inline-flex h-10 cursor-pointer items-center rounded-full bg-[#4ADE9B] px-4 text-sm font-semibold text-[#06281A]">
            {photo ? "Change photo" : "Add your photo"}
          </label>
          <input id="photo" type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
        </div>
      </div>
    </div>
  );
}
