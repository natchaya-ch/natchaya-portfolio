import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { activities, awards, certificates, email, projects, resume, roleLabel } from "@/lib/data";
import { formatRange } from "@/lib/format";

export const metadata: Metadata = { title: "Resume · Natchaya" };

/** A resume laid out like a real A4 sheet. It prints as one clean page. */
export default function ResumePage() {
  const led = activities.filter((a) => a.role === "lead").sort((a, b) => b.date.localeCompare(a.date));
  const staff = activities.filter((a) => a.role === "staff").sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen bg-[var(--line)] pb-16 print:bg-white print:pb-0">
      <header className="no-print sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/" className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-[var(--muted)] hover:text-[var(--purple)]">← Back to portfolio</Link>
          <PrintButton className="btn btn-primary" />
        </div>
      </header>

      {/* the sheet */}
      <article className="resume-sheet mx-auto mt-8 w-full max-w-[210mm] bg-white px-6 py-8 text-[#111214] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] sm:px-[16mm] sm:py-[14mm] print:mt-0 print:max-w-none print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#111214] pb-4">
          <div>
            <h1 className="font-display text-[40px] font-bold leading-none tracking-tight">Natchaya</h1>
            <p className="mt-2 text-[15px] font-semibold text-[#6D28D9]">Software Engineering Student · UX/UI & Web</p>
          </div>
          <ul className="text-right text-[13px] leading-6 text-[#4b4f58]">
            <li>{email}</li>
            <li>Thailand</li>
            <li>natchaya-portfolio-l1p9.vercel.app</li>
          </ul>
        </header>

        <p className="mt-4 text-[14px] leading-6 text-[#30333a]">{resume.summary}</p>

        <div className="mt-6 grid gap-8 sm:grid-cols-[minmax(0,1fr)_180px] print:grid-cols-[minmax(0,1fr)_180px]">
          {/* main column */}
          <div className="flex flex-col gap-6">
            <Block title="Education">
              {resume.education.map((e) => (
                <Row key={e.school} title={e.school} meta={e.period} sub={e.degree} />
              ))}
            </Block>

            <Block title="Projects">
              {projects.map((p) => (
                <Row key={p.slug} title={p.title} meta={p.year} sub={p.category} />
              ))}
            </Block>

            <Block title="Leadership">
              {led.map((a) => (
                <Row key={a.title} title={a.title} meta={formatRange(a.date, a.end)} sub={`${roleLabel[a.role]}. ${a.place}.`} />
              ))}
            </Block>

            <Block title="Organising team">
              {staff.map((a) => (
                <Row key={a.title + a.date} title={a.title} meta={formatRange(a.date, a.end)} sub={a.detail} />
              ))}
            </Block>
          </div>

          {/* side column */}
          <aside className="flex flex-col gap-6">
            <Block title="Awards">
              {awards.map((a) => (
                <div key={a.title} className="text-[13px] leading-5">
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-[#5b5f68]">{[a.org, a.year].filter(Boolean).join(", ")}</p>
                </div>
              ))}
            </Block>

            <Block title="Certificates">
              {certificates.map((c) => (
                <div key={c.title} className="text-[13px] leading-5">
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-[#5b5f68]">{c.status === "planned" ? "In progress" : [c.issuer, c.date].filter(Boolean).join(", ")}</p>
                </div>
              ))}
            </Block>

            {resume.skills.map((s) => (
              <Block key={s.group} title={s.group}>
                <ul className="text-[13px] leading-6">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </Block>
            ))}

          </aside>
        </div>
      </article>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid">
      <h2 className="mb-2 border-b border-[#d9dae0] pb-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6D28D9]">{title}</h2>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

function Row({ title, meta, sub }: { title: string; meta?: string; sub?: string }) {
  return (
    <div className="break-inside-avoid text-[13px] leading-5">
      <p className="flex flex-wrap justify-between gap-x-4"><span className="font-semibold">{title}</span>{meta && <span className="text-[#5b5f68]">{meta}</span>}</p>
      {sub && <p className="text-[#5b5f68]">{sub}</p>}
    </div>
  );
}
