import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTEFACTS, WEEKS, projectById } from "@/lib/curriculum";
import { getArtefacts, getDoneResources, getNotes, getProgress } from "@/lib/data";
import { isOwner } from "@/lib/auth";
import { SectionTitle, StatusPill } from "@/components/bits";
import { ArtefactList, NoteList, ResourceList } from "@/components/lists";
import { NoteEditor, Uploader } from "@/components/owner";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return { title: projectById((await params).id)?.title ?? "Project" };
}

export default async function ProjectPage({ params }: P) {
  const project = projectById((await params).id);
  if (!project) notFound();
  const owner = await isOwner();
  const [files, notes, done, progress] = await Promise.all([getArtefacts(owner, { project: project.id }), getNotes(owner, { project: project.id }), getDoneResources(), getProgress()]);
  const weeks = WEEKS.filter((w) => w.n >= project.weeks[0] && w.n <= project.weeks[1]);
  const blob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

  return (
    <div className="space-y-10">
      <header className="pt-4">
        <Link href="/portfolio" className="text-[13px] font-semibold text-[var(--soft)] hover:text-[var(--ink)]">← Portfolio</Link>
        <p className="eyebrow mt-4">{project.code} · {project.kind} · {project.data}</p>
        <h1 className="serif mt-2 text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[46px]">{project.title}</h1>
        <p className="mt-4 max-w-[760px] text-[17px] leading-relaxed text-[var(--soft)]">{project.problem}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <p className="eyebrow">What it teaches</p>
          <ul className="mt-2 space-y-1.5 text-[15px]">{project.lessons.map((l) => <li key={l} className="flex gap-2"><span className="text-[var(--faint)]">•</span>{l}</li>)}</ul>
        </section>
        <section className="space-y-4">
          <div className="card p-5" style={{ background: "var(--accent-soft)" }}>
            <p className="eyebrow" style={{ color: "var(--accent)" }}>Done means</p>
            <p className="mt-1.5 text-[15px] leading-relaxed">{project.done}</p>
          </div>
          <div className="card p-5">
            <p className="eyebrow">Weeks</p>
            <ul className="mt-2 space-y-2">
              {weeks.map((w) => <li key={w.n}><Link href={`/week/${w.n}`} className="flex items-center gap-2 text-[14.5px] hover:text-[var(--accent)]"><span className="num w-14 text-[var(--faint)]">Week {w.n}</span><span className="flex-1 truncate">{w.title}</span><StatusPill status={progress[w.n].status} /></Link></li>)}
            </ul>
          </div>
        </section>
      </div>

      <section>
        <SectionTitle>Artefacts</SectionTitle>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {ARTEFACTS.map((a) => {
            const items = files.filter((f) => f.kind === a.id);
            return (
              <div key={a.id} className={`card p-4 ${items.length ? "" : "opacity-70"}`}>
                <p className="flex items-center gap-2 text-[14px] font-semibold">{items.length ? <span className="text-[var(--done)]">✓</span> : <span className="text-[var(--faint)]">○</span>}{a.label}</p>
                {items.map((f) => <a key={f.id} href={f.url} target="_blank" rel="noreferrer" className="mt-1 block truncate text-[13px] text-[var(--accent)] hover:underline">{f.title}</a>)}
                {!items.length && <p className="mt-1 text-[12.5px] text-[var(--faint)]">Not yet</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <SectionTitle>All files and links</SectionTitle>
        {owner && <Uploader project={project.id} blob={blob} defaultKind="brief" />}
        <ArtefactList items={files} owner={owner} empty={owner ? "Upload the problem brief to begin." : "Artefacts will appear here as the project progresses."} />
      </section>

      <section className="space-y-3">
        <SectionTitle>Project log</SectionTitle>
        {owner && <NoteEditor project={project.id} placeholder="Decisions, findings, what changed and why. Markdown works." />}
        <NoteList items={notes} owner={owner} empty="No project notes yet." />
      </section>

      <section>
        <SectionTitle>Data and references</SectionTitle>
        <ResourceList items={project.resources} done={done} owner={owner} />
      </section>
    </div>
  );
}
