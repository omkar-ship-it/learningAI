"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { upload } from "@vercel/blob/client";
import { Check, Eye, EyeOff, Link2, Loader2, Pencil, Trash2, Upload } from "lucide-react";
import { addArtefact, deleteArtefact, deleteNote, saveNote, setArtefactPublic, setStartDate, setWeekScore, setWeekStatus, toggleResource } from "@/app/actions";
import { ARTEFACTS } from "@/lib/curriculum";
import type { Status } from "@/lib/data";

/** Runs a server action, shows a spinner, surfaces errors instead of failing silently. */
function useAct() {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const run = (fn: () => Promise<unknown>, after?: () => void) => start(async () => {
    setError(null);
    try { await fn(); after?.(); } catch (e) { setError((e as Error).message || "Something went wrong."); }
  });
  return { pending, error, run };
}

/* ---------- week progress ---------- */

export function WeekControls({ week, status, score }: { week: number; status: Status; score: number | null }) {
  const { pending, error, run } = useAct();
  const opts: { v: Status; label: string }[] = [{ v: "todo", label: "Not started" }, { v: "doing", label: "In progress" }, { v: "done", label: "Done" }];
  return (
    <div className="card flex flex-wrap items-center gap-x-6 gap-y-3 p-4">
      <div className="flex items-center gap-2">
        <span className="eyebrow">Status</span>
        <div className="flex rounded-full bg-[var(--sunk)] p-1">
          {opts.map((o) => (
            <button key={o.v} type="button" disabled={pending} onClick={() => run(() => setWeekStatus(week, o.v))}
              className={`rounded-full px-3 py-1 text-[13px] font-semibold transition-colors ${status === o.v ? "bg-white text-[var(--ink)] shadow-sm" : "text-[var(--soft)]"}`}>{o.label}</button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="eyebrow">Teach-back</span>
        {[1, 2, 3, 4, 5].map((s) => (
          <button key={s} type="button" disabled={pending} aria-label={`Score ${s} of 5`} onClick={() => run(() => setWeekScore(week, score === s ? null : s))}
            className={`grid h-7 w-7 place-items-center rounded-full text-[13px] font-bold ${score != null && s <= score ? "bg-[var(--accent)] text-white" : "bg-[var(--sunk)] text-[var(--faint)]"}`}>{s}</button>
        ))}
      </div>
      {pending && <Loader2 size={16} className="animate-spin text-[var(--faint)]" />}
      {error && <span className="text-[13px] text-[var(--danger)]">{error}</span>}
    </div>
  );
}

export function ResourceCheck({ url, done }: { url: string; done: boolean }) {
  const { pending, run } = useAct();
  return (
    <button type="button" disabled={pending} aria-label={done ? "Mark as not done" : "Mark as done"} onClick={() => run(() => toggleResource(url, !done))}
      className={`grid h-6 w-6 flex-none place-items-center rounded-md border transition-colors ${done ? "border-[var(--done)] bg-[var(--done)] text-white" : "border-[var(--line)] bg-white text-transparent hover:border-[var(--done)]"}`}>
      {pending ? <Loader2 size={13} className="animate-spin text-[var(--faint)]" /> : <Check size={14} strokeWidth={3} />}
    </button>
  );
}

export function StartDate({ value }: { value: string | null }) {
  const { pending, error, run } = useAct();
  return (
    <label className="flex items-center gap-2 text-[13px] text-[var(--soft)]">
      Start date
      <input type="date" defaultValue={value ?? ""} disabled={pending} className="field w-auto py-1.5 text-[13px]" onChange={(e) => e.target.value && run(() => setStartDate(e.target.value))} />
      {error && <span className="text-[var(--danger)]">{error}</span>}
    </label>
  );
}

/* ---------- learnings ---------- */

type NoteLike = { id: string; title: string; body: string; isPublic: boolean };

export function NoteEditor({ week, project, note, onDone, placeholder }: { week?: number; project?: string; note?: NoteLike; onDone?: () => void; placeholder?: string }) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [body, setBody] = useState(note?.body ?? "");
  const [isPublic, setPublic] = useState(note?.isPublic ?? false);
  const { pending, error, run } = useAct();
  const save = () => run(() => saveNote({ id: note?.id, week: week ?? null, project: project ?? null, title, body, isPublic }), () => { if (!note) { setTitle(""); setBody(""); setPublic(false); } onDone?.(); });
  return (
    <div className="card space-y-3 p-4">
      <input className="field font-semibold" placeholder="Title, e.g. “Why accuracy lies”" value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} />
      <textarea className="field min-h-[160px] leading-relaxed" placeholder={placeholder ?? "What I learned, in my own words. Markdown works: **bold**, - lists, [links](https://…)"} value={body} onChange={(e) => setBody(e.target.value)} />
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setPublic(!isPublic)} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--soft)]">
          {isPublic ? <Eye size={15} /> : <EyeOff size={15} />}{isPublic ? "Shared on the public page" : "Private (only you)"}
        </button>
        <span className="flex-1" />
        {error && <span className="text-[13px] text-[var(--danger)]">{error}</span>}
        {onDone && note && <button type="button" className="btn btn-ghost" onClick={onDone}>Cancel</button>}
        <button type="button" className="btn btn-primary" disabled={pending || !title.trim()} onClick={save}>{pending ? <Loader2 size={15} className="animate-spin" /> : null}{note ? "Save" : "Add learning"}</button>
      </div>
    </div>
  );
}

export function NoteActions({ note }: { note: NoteLike }) {
  const [editing, setEditing] = useState(false);
  const [sure, setSure] = useState(false);
  const { pending, run } = useAct();
  const router = useRouter();
  if (editing) return <div className="mt-3"><NoteEditor note={note} onDone={() => { setEditing(false); router.refresh(); }} /></div>;
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label="Edit" onClick={() => setEditing(true)} className="grid h-8 w-8 place-items-center rounded-full text-[var(--faint)] hover:bg-[var(--sunk)] hover:text-[var(--ink)]"><Pencil size={15} /></button>
      <button type="button" aria-label={sure ? "Tap again to delete" : "Delete"} disabled={pending} onClick={() => (sure ? run(() => deleteNote(note.id)) : setSure(true))}
        className={`grid h-8 place-items-center rounded-full px-2 text-[12px] font-semibold ${sure ? "bg-[#fbe5e3] text-[var(--danger)]" : "w-8 text-[var(--faint)] hover:bg-[var(--sunk)]"}`}>{sure ? "Delete?" : <Trash2 size={15} />}</button>
    </div>
  );
}

/* ---------- files and links ---------- */

export function Uploader({ week, project, blob, defaultKind = "file" }: { week?: number; project?: string; blob: boolean; defaultKind?: string }) {
  const [mode, setMode] = useState<"file" | "link">("file");
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [kind, setKind] = useState(defaultKind);
  const [isPublic, setPublic] = useState(true);
  const [progress, setProgress] = useState<number | null>(null);
  const { pending, error, run } = useAct();

  const submit = () => run(async () => {
    let finalUrl = url.trim(), contentType: string | null = null, size: number | null = null;
    if (mode === "file") {
      if (!file) throw new Error("Choose a file first.");
      contentType = file.type || null; size = file.size;
      if (blob) {
        const res = await upload(`artefacts/${file.name}`, file, { access: "public", handleUploadUrl: "/api/upload", onUploadProgress: (p) => setProgress(Math.round(p.percentage)) });
        finalUrl = res.url;
      } else {
        const fd = new FormData(); fd.append("file", file);
        const r = await fetch("/api/upload-local", { method: "POST", body: fd });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error ?? "Upload failed.");
        finalUrl = j.url;
      }
    } else if (!/^https?:\/\//.test(finalUrl)) throw new Error("Paste a full link starting with https://");
    await addArtefact({ week: week ?? null, project: project ?? null, kind: mode === "link" && kind === "file" ? "link" : kind, title: title.trim() || file?.name || finalUrl, url: finalUrl, isLink: mode === "link", contentType, size, isPublic });
  }, () => { setFile(null); setTitle(""); setUrl(""); setProgress(null); setPublic(true); });

  return (
    <div className="card space-y-3 p-4">
      <div className="flex gap-1 rounded-full bg-[var(--sunk)] p-1 text-[13px] font-semibold">
        {(["file", "link"] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 ${mode === m ? "bg-white shadow-sm" : "text-[var(--soft)]"}`}>
            {m === "file" ? <Upload size={14} /> : <Link2 size={14} />}{m === "file" ? "Upload a file" : "Add a link"}
          </button>
        ))}
      </div>
      {mode === "file" ? (
        <label className="flex cursor-pointer items-center gap-3 rounded-[12px] border border-dashed border-[var(--line)] bg-[var(--bg)] px-4 py-5 text-[14px] text-[var(--soft)] hover:border-[var(--accent)]">
          <Upload size={18} />
          <span className="min-w-0 flex-1 truncate">{file ? file.name : "PDF, slides, notebook, image… up to 100 MB"}</span>
          <input type="file" className="sr-only" onChange={(e) => { const f = e.target.files?.[0] ?? null; setFile(f); if (f && !title) setTitle(f.name.replace(/\.[^.]+$/, "")); }} />
        </label>
      ) : (
        <input className="field" placeholder="https://… (Google Doc, Colab, GitHub, Loom…)" value={url} onChange={(e) => setUrl(e.target.value)} />
      )}
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <input className="field" placeholder="Title" value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} />
        {project && (
          <select className="field sm:w-[190px]" value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Which artefact">
            <option value="file">Other file</option>
            {ARTEFACTS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
          </select>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setPublic(!isPublic)} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--soft)]">
          {isPublic ? <Eye size={15} /> : <EyeOff size={15} />}{isPublic ? "Shown on the public page" : "Private (only you)"}
        </button>
        <span className="flex-1" />
        {error && <span className="text-[13px] text-[var(--danger)]">{error}</span>}
        {progress != null && pending && <span className="num text-[13px] text-[var(--soft)]">{progress}%</span>}
        <button type="button" className="btn btn-primary" disabled={pending || (mode === "file" ? !file : !url.trim())} onClick={submit}>{pending ? <Loader2 size={15} className="animate-spin" /> : null}{mode === "file" ? "Upload" : "Add link"}</button>
      </div>
    </div>
  );
}

export function ArtefactActions({ id, isPublic }: { id: string; isPublic: boolean }) {
  const [sure, setSure] = useState(false);
  const { pending, run } = useAct();
  return (
    <div className="flex flex-none items-center gap-1">
      <button type="button" aria-label={isPublic ? "Make private" : "Show publicly"} title={isPublic ? "Public: click to make private" : "Private: click to show publicly"} disabled={pending} onClick={() => run(() => setArtefactPublic(id, !isPublic))}
        className="grid h-8 w-8 place-items-center rounded-full text-[var(--faint)] hover:bg-[var(--sunk)] hover:text-[var(--ink)]">{isPublic ? <Eye size={15} /> : <EyeOff size={15} />}</button>
      <button type="button" aria-label={sure ? "Tap again to delete" : "Delete"} disabled={pending} onClick={() => (sure ? run(() => deleteArtefact(id)) : setSure(true))}
        className={`grid h-8 place-items-center rounded-full px-2 text-[12px] font-semibold ${sure ? "bg-[#fbe5e3] text-[var(--danger)]" : "w-8 text-[var(--faint)] hover:bg-[var(--sunk)]"}`}>{sure ? "Delete?" : <Trash2 size={15} />}</button>
    </div>
  );
}
