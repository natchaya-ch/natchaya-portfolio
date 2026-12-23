import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { email } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[var(--foreground)] py-16 text-[var(--background)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <h2 className="max-w-3xl font-display text-[clamp(40px,6vw,80px)] font-bold leading-[1.05]">Let&apos;s build something meaningful together.</h2>
        <div className="mb-16 mt-8 flex flex-wrap items-center gap-4">
          <CopyEmail email={email} className="btn border-[var(--background)] bg-[var(--background)] text-[var(--foreground)]" />
          <span>{email}</span>
          <Link href="/contact" className="btn border-current bg-transparent text-inherit">Contact page</Link>
        </div>
        <small className="opacity-70">© 2026 Natchaya · Designed with care</small>
      </div>
    </footer>
  );
}
