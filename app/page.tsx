import ActivityTimeline from "@/components/ActivityTimeline";
import CopyEmail from "@/components/CopyEmail";
import Link from "next/link";
import ProfileCard from "@/components/ProfileCard";
import ProjectList from "@/components/ProjectList";
import Reveal from "@/components/Reveal";
import SiteChrome from "@/components/SiteChrome";
import { email, projects, resume } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <SiteChrome />

      <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <section id="about" className="grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Reveal>
            <p className="text-sm font-semibold text-[var(--purple)]">Portfolio 2026</p>
            <h1 className="mt-4 font-display text-[clamp(44px,6vw,80px)] font-bold leading-[1.02]">Thoughtful design,<br /><span className="text-[var(--muted)]">made for people.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">I&apos;m Natchaya, a Software Engineering student at the Faculty of Informatics, Burapha University. I design and build digital products, and lead student club projects along the way.</p>
          </Reveal>
          <Reveal className="hidden lg:block"><ProfileCard /></Reveal>
        </section>

        {/* ============ EXPERIENCE ============ */}
        <Part id="experience" eyebrow="01" title="Experience" intro="Projects I have designed and built, and the student club work I have led and supported." />

        <Sub id="work" title="Projects" intro={`Click a project to open its case study right here, or press 1 to ${projects.length}.`}>
          <ProjectList />
        </Sub>

        <Sub id="activity" title="Activities" intro="Student club and faculty projects. Pick a year, swipe or use the arrows, and click any activity for photos and details.">
          <ActivityTimeline />
        </Sub>

        <section className="scroll-mt-20 border-t-2 border-[var(--foreground)] py-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-display text-sm font-bold text-[var(--purple)]">02</p>
              <h2 className="mt-2 font-display text-[clamp(48px,8vw,104px)] font-bold leading-[0.95] tracking-tight">Resume</h2>
              <p className="mt-4 text-lg leading-8 text-[var(--muted)]">{resume.summary}</p>
            </div>
            <Link href="/resume" className="btn btn-primary">View full resume →</Link>
          </Reveal>
        </section>

        <section id="contact" className="scroll-mt-20 py-16">
          <Reveal className="rounded-3xl bg-[var(--foreground)] p-8 text-[var(--background)] sm:p-12">
            <h2 className="max-w-3xl font-display text-[clamp(36px,5vw,64px)] font-bold leading-[1.05]">Let&apos;s build something meaningful together.</h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CopyEmail email={email} className="btn border-[var(--background)] bg-[var(--background)] text-[var(--foreground)]" />
              <span>{email}</span>
            </div>
          </Reveal>
          <p className="mt-8 text-sm text-[var(--muted)]">© 2026 Natchaya · Designed with care</p>
        </section>
      </main>
    </>
  );
}

/** A main part of the page (Experience, Resume): big title band. */
function Part({ id, eyebrow, title, intro, action }: { id: string; eyebrow: string; title: string; intro: string; action?: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t-2 border-[var(--foreground)] pb-8 pt-16">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-display text-sm font-bold text-[var(--purple)]">{eyebrow}</p>
          <h2 className="mt-2 font-display text-[clamp(48px,8vw,104px)] font-bold leading-[0.95] tracking-tight">{title}</h2>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">{intro}</p>
        </div>
        {action}
      </Reveal>
    </section>
  );
}

/** A sub-section inside a part. */
function Sub({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 pb-16 pt-8">
      <Reveal className="mb-8 max-w-2xl">
        <h3 className="font-display text-[clamp(28px,3.6vw,40px)] font-bold">{title}</h3>
        <p className="mt-2 leading-7 text-[var(--muted)]">{intro}</p>
      </Reveal>
      {children}
    </section>
  );
}
