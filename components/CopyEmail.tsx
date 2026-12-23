"use client";

import { useState } from "react";

export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [msg, setMsg] = useState("Copy email");
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setMsg("Copied"); }
    catch { setMsg("Copy failed"); }
    setTimeout(() => setMsg("Copy email"), 1800);
  };
  return <button type="button" onClick={copy} className={className} aria-live="polite">{msg}</button>;
}
