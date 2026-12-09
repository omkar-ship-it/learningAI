import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_RESOURCES, ARTEFACTS, PHASES, PROJECTS, WEEKS, projectById } from "@/lib/curriculum";
import { currentWeek, getArtefacts, getDoneResources, getNotes, getProgress, getStartDate, plannedWeek } from "@/lib/data";
import { isOwner } from "@/lib/auth";
import { PathStrip, SectionTitle, StatusPill } from "@/components/bits";
import { NoteList } from "@/components/lists";
import { StartDate } from "@/components/owner";

export const dynamic = "force-dynamic";

export default async function Home() {
  const owner = await isOwner();
  const [progress, done, start, notes, files] = await Promise.all([getProgress(), getDoneResources(), getStartDate(), getNotes(owner, {}, 3), getArtefacts(owner)]);
  const weeksDone = WEEKS.filter((w) => progress[w.n].status === "done").length;
  const now = currentWeek(progress);
  const planned = plannedWeek(start);
  const nowPhase = PHASES[now.phase];
  const readCount = ALL_RESOURCES.filter((r) => done.has(r.url)).length;

  return (
    <div className="space-y-12">
      <section className="pt-6">
        <p className="eyebrow">A product leader&apos;s path · 26 weeks</p>
        <h1 className="serif mt-2 max-w-[760px] text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[52px]">From machine learning to agentic AI, learned in public.</h1>
        <p className="mt-4 max-w-[680px] text-[17px] leading-relaxed text-[var(--soft)]">
          Concepts, evaluation, limitations and risks, put to work on five real-world projects. The goal: frame problems well, work as a peer with data scientists and ML engineers, and ship AI that holds up at scale.
        </p>
      </section>

      <section className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { k: "Weeks done", v: `${weeksDone} / 26` },
            { k: "Readings & videos", v: `${readCount} / ${ALL_RESOURCES.length}` },
            { k: "Projects", v: `${PROJECTS.filter((p) => files.some((f) => f.project === p.id && f.kind === "case")).length} / ${PROJECTS.length} shipped` },
            { k: "Files & links", v: String(files.length) },
          ].map((s) => (
            <div key={s.k} className="card px-4 py-3.5">
              <p className="eyebrow">{s.k}</p>
              <p className="num serif mt-1 text-[26px] font-semibold">{s.v}</p>
            </div>
          ))}
        </div>
        <div className="card p-5">
          <PathStrip progress={progress} />
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] text-[var(--soft)]">
            {PHASES.map((p) => <span key={p.n} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{p.title}</span>)}
          </div>
          {(owner || planned != null) && (
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-3 text-[13px] text-[var(--soft)]">
              {owner && <StartDate value={start} />}
              {planned != null && <span>{planned === 0 ? "Starts soon." : `By the calendar: week ${planned}.`} {planned > 0 && now.n < planned ? `${planned - now.n} week${planned - now.n > 1 ? "s" : ""} behind. That's fine: depth over speed.` : planned > 0 ? "On track." : ""}</span>}
            </div>
          )}
        </div>
      </section>

      <section>
        <SectionTitle>This week</SectionTitle>
        <Link href={`/week/${now.n}`} className="card group block p-6 transition-shadow hover:shadow-[0_10px_30px_-18px_rgba(0,0,0,.35)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold text-white" style={{ background: nowPhase.color }}>Phase {nowPhase.n} · {nowPhase.title}</span>
            <StatusPill status={progress[now.n].status} />
            {now.project && <span className="rounded-full bg-[var(--sunk)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--soft)]">{projectById(now.project)?.code} {projectById(now.project)?.title}</span>}
          </div>
          <h3 className="serif mt-3 text-[30px] font-semibold tracking-[-0.01em]">Week {now.n}: {now.title}</h3>
          <p className="mt-2 text-[15px] text-[var(--soft)]">{now.concepts.slice(0, 4).join(" · ")}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent)]">Open the week <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </section>

      <section>
        <SectionTitle>The path</SectionTitle>
        <div className="space-y-4">
          {PHASES.map((p) => {
            const weeks = WEEKS.filter((w) => w.phase === p.n);
            const d = weeks.filter((w) => progress[w.n].status === "done").length;
            return (
              <div key={p.n} className="card overflow-hidden">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--line)] px-5 py-4" style={{ borderLeft: `4px solid ${p.color}` }}>
                  <h3 className="serif text-[20px] font-semibold">{p.n}. {p.title}</h3>
                  <span className="num text-[13px] text-[var(--faint)]">Weeks {p.weeks[0]}{p.weeks[1] !== p.weeks[0] ? `–${p.weeks[1]}` : ""} · {d}/{weeks.length} done</span>
                  <p className="w-full text-[14px] text-[var(--soft)]">{p.goal}</p>
                </div>
                <ul className="divide-y divide-[var(--line)]">
                  {weeks.map((w) => (
                    <li key={w.n}>
                      <Link href={`/week/${w.n}`} className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--bg)]">
                        <span className="num w-14 flex-none text-[13px] font-semibold text-[var(--faint)]">Week {w.n}</span>
                        <span className="min-w-0 flex-1 truncate font-medium">{w.title}</span>
                        {w.project && <span className="hidden flex-none rounded-full bg-[var(--sunk)] px-2 py-0.5 text-[11.5px] font-semibold text-[var(--soft)] sm:inline">{projectById(w.project)?.code}</span>}
                        <StatusPill status={progress[w.n].status} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <SectionTitle aside={<Link href="/portfolio" className="text-[14px] font-semibold text-[var(--accent)]">All projects →</Link>}>Portfolio</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => {
            const have = new Set(files.filter((f) => f.project === p.id).map((f) => f.kind));
            return (
              <Link key={p.id} href={`/portfolio/${p.id}`} className="card block p-5 hover:shadow-[0_10px_30px_-18px_rgba(0,0,0,.35)]">
                <p className="eyebrow">{p.code} · {p.kind} · weeks {p.weeks[0]}–{p.weeks[1]}</p>
                <h3 className="serif mt-1.5 text-[19px] font-semibold leading-snug">{p.title}</h3>
                <p className="mt-1 text-[13px] text-[var(--soft)]">{p.data}</p>
                <div className="mt-3 flex gap-1" title="Artefacts: brief, options, demo, evaluation, risks, scale plan, case study">
                  {ARTEFACTS.map((a) => <span key={a.id} title={a.label} className={`h-1.5 flex-1 rounded-full ${have.has(a.id) ? "bg-[var(--done)]" : "bg-[var(--sunk)]"}`} />)}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <SectionTitle aside={<Link href="/journal" className="text-[14px] font-semibold text-[var(--accent)]">Journal →</Link>}>Latest learnings</SectionTitle>
        <NoteList items={notes} owner={owner} showWhere empty="Learnings will appear here as the weeks go by." />
      </section>
    </div>
  );
}
