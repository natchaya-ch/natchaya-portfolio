import ActivityTimeline from "@/components/ActivityTimeline";
import CopyEmail from "@/components/CopyEmail";
import PrintButton from "@/components/PrintButton";
import ProfileCard from "@/components/ProfileCard";
import ProjectList from "@/components/ProjectList";
import Reveal from "@/components/Reveal";
import SiteChrome from "@/components/SiteChrome";
import { activities, awards, certificates, email, projects, resume } from "@/lib/data";

export default function HomePage() {
  const led = activities.filter((a) => a.role === "lead").length;
  return (
    <>
      <SiteChrome />

      <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <section id="about" className="grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Reveal>
            <p className="text-sm font-semibold text-[var(--purple)]">Portfolio 2026</p>
            <h1 className="mt-4 font-display text-[clamp(44px,6vw,80px)] font-bold leading-[1.02]">Thoughtful design,<br /><span className="text-[var(--muted)]">made for people.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">I&apos;m Natchaya, a Software Engineering student at the Faculty of Informatics, Burapha University. I design and build digital products, and lead student club projects along the way.</p>
            <div className="mt-8 flex flex-wrap gap-8">
              <Stat n={projects.length} label="Selected projects" />
              <Stat n={activities.length} label="Activities" />
              <Stat n={led} label="Projects led" />
              <Stat n={awards.length + certificates.length} label="Awards & certificates" />
            </div>
          </Reveal>
          <Reveal className="hidden lg:block"><ProfileCard /></Reveal>
        </section>

        {/* ============ EXPERIENCE ============ */}
        <Part id="experience" eyebrow="01" title="Experience" intro="Projects I have designed and built, and the student club work I have led and supported." />

        <Sub id="work" title="Projects" intro={`Click a project to open its case study right here, or press 1 to ${projects.length}.`}>
          <ProjectList />
        </Sub>

        <Sub id="activity" title="Activities" intro="Student club and faculty projects from academic year 2569. Click any activity to see photos and details.">
          <ActivityTimeline />
        </Sub>

        {/* ============ RESUME ============ */}
        <Part id="resume" eyebrow="02" title="Resume" intro={resume.summary} action={
          <div className="no-print flex flex-wrap gap-2">
            {resume.resumePdf && <a href={resume.resumePdf} className="btn btn-primary" target="_blank" rel="noopener">Download PDF</a>}
            <PrintButton className={resume.resumePdf ? "btn" : "btn btn-primary"} />
          </div>
        } />

        <Reveal className="grid gap-4 pb-16 md:grid-cols-2">
          <Card title="Education">
            {resume.education.map((e) => (
              <div key={e.school}><p className="font-semibold">{e.school}</p><p className="text-sm text-[var(--muted)]">{e.degree}</p><p className="mt-1 text-sm text-[var(--muted)]">{e.period}</p></div>
            ))}
          </Card>
          <Card title="Skills">
            {resume.skills.map((s) => (
              <div key={s.group}>
                <p className="mb-2 text-sm font-semibold">{s.group}</p>
                <div className="flex flex-wrap gap-2">{s.items.map((i) => <span key={i} className="rounded-full border border-[var(--line)] px-2 py-1 text-sm">{i}</span>)}</div>
              </div>
            ))}
          </Card>
          <Card title="Leadership" wide>
            <ul className="flex flex-col gap-2">{resume.leadership.map((l) => <li key={l} className="flex gap-2"><span className="text-[var(--green)]" aria-hidden="true">●</span>{l}</li>)}</ul>
          </Card>
        </Reveal>

        <Sub id="awards" title="Awards" intro="Honours I have received. Open a row for details.">
          <Reveal className="border-t border-[var(--foreground)]">
            {awards.map((a) => (
              <details key={a.title} className="border-b border-[var(--line)]">
                <summary className="grid grid-cols-[minmax(0,1fr)_32px] items-center gap-4 px-2 py-6">
                  <span>
                    <span className="block font-display text-[clamp(20px,2.4vw,28px)] font-bold">{a.title}</span>
                    <span className="text-sm text-[var(--muted)]">{[a.titleTh, a.org, a.year].filter(Boolean).join(" · ")}</span>
                  </span>
                  <span className="plus text-2xl text-[var(--green)] transition-transform" aria-hidden="true">+</span>
                </summary>
                <div className="px-2 pb-6 text-[var(--muted)]">
                  <p>{a.detail}</p>
                  {a.link && <a href={a.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-[var(--purple)] hover:underline">Read the announcement ↗</a>}
                </div>
              </details>
            ))}
          </Reveal>
        </Sub>

        <Sub id="certificates" title="Certificates" intro="Professional qualifications, earned and in progress.">
          <Reveal className="grid gap-4 md:grid-cols-2">
            {certificates.map((c) => (
              <article key={c.title} className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <h4 className="font-display text-2xl font-bold">{c.title}</h4>
                  <span className={c.status === "planned" ? "rounded-full border border-dashed border-[var(--purple)] px-2 py-1 text-xs font-semibold text-[var(--purple)]" : "tag"}>{c.status === "planned" ? "In progress" : "Earned"}</span>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">{[c.issuer, c.date].filter(Boolean).join(" · ")}</p>
                <p className="mt-4 text-[var(--muted)]">{c.detail}</p>
              </article>
            ))}
          </Reveal>
        </Sub>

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

function Stat({ n, label }: { n: number; label: string }) {
  return <div><b className="block font-display text-4xl font-bold leading-none text-[var(--green)]">{n}</b><span className="text-sm text-[var(--muted)]">{label}</span></div>;
}

function Card({ title, wide, children }: { title: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <section className={`flex flex-col gap-4 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 ${wide ? "md:col-span-2" : ""}`}>
      <h3 className="font-display text-xl font-bold">{title}</h3>
      {children}
    </section>
  );
}
