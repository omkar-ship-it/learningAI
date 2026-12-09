import Link from "next/link";
import { EyeOff, FileText, Link2 } from "lucide-react";
import { ARTEFACTS, WEEKS, projectById, type Resource } from "@/lib/curriculum";
import type { Artefact, Note } from "@/lib/data";
import { KindBadge, Markdown, fmtDate, fmtSize } from "./bits";
import { ArtefactActions, NoteActions, ResourceCheck } from "./owner";

export function ResourceList({ items, done, owner }: { items: Resource[]; done: Set<string>; owner: boolean }) {
  return (
    <ul className="card divide-y divide-[var(--line)]">
      {items.map((r) => {
        const isDone = done.has(r.url);
        return (
          <li key={r.url} className="flex items-start gap-3 px-4 py-3">
            {owner ? <ResourceCheck url={r.url} done={isDone} /> : <span className={`mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-md text-[13px] ${isDone ? "bg-[#dff1e8] text-[var(--done)]" : "bg-[var(--sunk)] text-transparent"}`}>✓</span>}
            <div className="min-w-0 flex-1">
              <a href={r.url} target="_blank" rel="noreferrer" className={`font-semibold leading-snug hover:text-[var(--accent)] hover:underline ${isDone ? "text-[var(--soft)]" : ""}`}>{r.title} ↗</a>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--soft)]">
                <KindBadge kind={r.kind} />
                {r.minutes ? <span className="num">{r.minutes >= 60 ? `${Math.floor(r.minutes / 60)} h ${r.minutes % 60 ? `${r.minutes % 60} min` : ""}` : `${r.minutes} min`}</span> : null}
                {r.note ? <span>{r.note}</span> : null}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function NoteList({ items, owner, showWhere = false, empty }: { items: Note[]; owner: boolean; showWhere?: boolean; empty: string }) {
  if (!items.length) return <p className="card px-4 py-6 text-center text-[14px] text-[var(--faint)]">{empty}</p>;
  return (
    <div className="space-y-3">
      {items.map((n) => {
        const where = n.week != null ? { href: `/week/${n.week}`, label: `Week ${n.week} · ${WEEKS.find((w) => w.n === n.week)?.title ?? ""}` } : n.project ? { href: `/portfolio/${n.project}`, label: projectById(n.project)?.title ?? n.project } : null;
        return (
          <article key={n.id} className="card p-5">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="serif text-[19px] font-semibold leading-snug">{n.title}</h3>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12.5px] text-[var(--faint)]">
                  <span>{fmtDate(n.createdAt)}</span>
                  {showWhere && where ? <><span>·</span><Link href={where.href} className="hover:text-[var(--accent)] hover:underline">{where.label}</Link></> : null}
                  {!n.isPublic ? <span className="inline-flex items-center gap-1"><EyeOff size={12} />private</span> : null}
                </p>
              </div>
              {owner && <NoteActions note={{ id: n.id, title: n.title, body: n.body, isPublic: n.isPublic }} />}
            </div>
            {n.body ? <div className="mt-2"><Markdown>{n.body}</Markdown></div> : null}
          </article>
        );
      })}
    </div>
  );
}

export function ArtefactList({ items, owner, empty }: { items: Artefact[]; owner: boolean; empty: string }) {
  if (!items.length) return <p className="card px-4 py-6 text-center text-[14px] text-[var(--faint)]">{empty}</p>;
  return (
    <ul className="card divide-y divide-[var(--line)]">
      {items.map((a) => {
        const label = ARTEFACTS.find((x) => x.id === a.kind)?.label;
        return (
          <li key={a.id} className="flex items-center gap-3 px-4 py-3">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)]">{a.isLink ? <Link2 size={17} /> : <FileText size={17} />}</span>
            <div className="min-w-0 flex-1">
              <a href={a.url} target="_blank" rel="noreferrer" className="block truncate font-semibold hover:text-[var(--accent)] hover:underline">{a.title}</a>
              <p className="text-[12.5px] text-[var(--faint)]">{[label, a.isLink ? "Link" : fmtSize(a.size), fmtDate(a.createdAt), a.isPublic ? "" : "private"].filter(Boolean).join(" · ")}</p>
            </div>
            {owner && <ArtefactActions id={a.id} isPublic={a.isPublic} />}
          </li>
        );
      })}
    </ul>
  );
}
