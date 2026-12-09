import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PHASES, WEEKS, projectById } from "@/lib/curriculum";
import { getArtefacts, getDoneResources, getNotes, getProgress } from "@/lib/data";
import { isOwner } from "@/lib/auth";
import { SectionTitle, StatusPill } from "@/components/bits";
import { ArtefactList, NoteList, ResourceList } from "@/components/lists";
import { NoteEditor, Uploader, WeekControls } from "@/components/owner";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const n = Number((await params).n);
  const w = WEEKS.find((x) => x.n === n);
  return { title: w ? `Week ${w.n}: ${w.title}` : "Week" };
}

export default async function WeekPage({ params }: P) {
  const n = Number((await params).n);
  const week = WEEKS.find((w) => w.n === n);
  if (!week) notFound();
  const phase = PHASES[week.phase];
  const owner = await isOwner();
  const [progress, done, notes, files] = await Promise.all([getProgress(), getDoneResources(), getNotes(owner, { week: n }), getArtefacts(owner, { week: n })]);
  const project = week.project ? projectById(week.project) : undefined;
  const prev = WEEKS.find((w) => w.n === n - 1), next = WEEKS.find((w) => w.n === n + 1);
  const blob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

  return (
    <div className="space-y-10">
      <header className="pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold text-white" style={{ background: phase.color }}>Phase {phase.n} · {phase.title}</span>
          <StatusPill status={progress[n].status} />
          {progress[n].score != null && <span className="rounded-full bg-[var(--sunk)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--soft)]">Teach-back {progress[n].score}/5</span>}
        </div>
        <h1 className="serif mt-3 text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[46px]">Week {n}: {week.title}</h1>
        {project && <Link href={`/portfolio/${project.id}`} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--accent)]">{project.code} · {project.title} →</Link>}
      </header>

      {owner && <WeekControls week={n} status={progress[n].status} score={progress[n].score} />}

      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <section>
          <SectionTitle>Concepts</SectionTitle>
          <ul className="card divide-y divide-[var(--line)]">
            {week.concepts.map((c) => <li key={c} className="px-4 py-3 text-[15px]">{c}</li>)}
          </ul>
        </section>
        <section className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow">Code walk-through</p>
            <p className="mt-1.5 text-[15px] leading-relaxed">{week.code}</p>
          </div>
          <div className="card p-5">
            <p className="eyebrow">Apply</p>
            <p className="mt-1.5 text-[15px] leading-relaxed">{week.apply}</p>
          </div>
          {phase.weeks[1] === n && (
            <div className="card border-[var(--accent)] p-5" style={{ background: "var(--accent-soft)" }}>
              <p className="eyebrow" style={{ color: "var(--accent)" }}>End-of-phase checkpoint</p>
              <p className="mt-1.5 text-[15px] leading-relaxed">{phase.checkpoint}</p>
            </div>
          )}
        </section>
      </div>

      <section>
        <SectionTitle aside={<span className="num whitespace-nowrap text-[13px] text-[var(--faint)]">{week.resources.filter((r) => done.has(r.url)).length}/{week.resources.length} done</span>}>Readings, videos and courses</SectionTitle>
        <ResourceList items={week.resources} done={done} owner={owner} />
      </section>

      <section>
        <SectionTitle>Questions for experts</SectionTitle>
        <ul className="card divide-y divide-[var(--line)]">
          {phase.askExperts.map((q) => <li key={q} className="px-4 py-3 text-[15px]">“{q}”</li>)}
        </ul>
      </section>

      <section className="space-y-3">
        <SectionTitle>Learnings</SectionTitle>
        {owner && <NoteEditor week={n} />}
        <NoteList items={notes} owner={owner} empty={owner ? "Nothing yet. Write what you learned this week in your own words." : "No learnings shared for this week yet."} />
      </section>

      <section className="space-y-3">
        <SectionTitle>Files and links</SectionTitle>
        {owner && <Uploader week={n} blob={blob} />}
        <ArtefactList items={files} owner={owner} empty={owner ? "Upload notebooks, notes, slides, or link a Colab or Google Doc." : "No files shared for this week yet."} />
      </section>

      <nav className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-[14px] font-semibold">
        {prev ? <Link href={`/week/${prev.n}`} className="inline-flex items-center gap-1.5 text-[var(--soft)] hover:text-[var(--ink)]"><ArrowLeft size={16} />Week {prev.n}: {prev.title}</Link> : <span />}
        {next ? <Link href={`/week/${next.n}`} className="inline-flex items-center gap-1.5 text-right text-[var(--soft)] hover:text-[var(--ink)]">Week {next.n}: {next.title}<ArrowRight size={16} /></Link> : <span />}
      </nav>
    </div>
  );
}
