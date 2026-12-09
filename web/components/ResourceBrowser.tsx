"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { PHASES, type ResourceKind } from "@/lib/curriculum";

type Item = { title: string; url: string; kind: ResourceKind; note?: string; minutes?: number; weeks: number[]; phases: number[]; done: boolean };
const KINDS: { v: ResourceKind | "all"; label: string }[] = [
  { v: "all", label: "All" }, { v: "video", label: "Videos" }, { v: "course", label: "Courses" }, { v: "article", label: "Articles" },
  { v: "book", label: "Books" }, { v: "paper", label: "Papers" }, { v: "docs", label: "Guides" }, { v: "dataset", label: "Datasets" }, { v: "tool", label: "Tools" },
];

export function ResourceBrowser({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<ResourceKind | "all">("all");
  const [phase, setPhase] = useState<number | "all">("all");
  const [hideDone, setHideDone] = useState(false);
  const shown = useMemo(() => items.filter((r) =>
    (kind === "all" || r.kind === kind) && (phase === "all" || r.phases.includes(phase)) && (!hideDone || !r.done) &&
    (!q.trim() || `${r.title} ${r.note ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()))), [items, q, kind, phase, hideDone]);

  return (
    <div className="space-y-4">
      <div className="card space-y-3 p-4">
        <label className="flex items-center gap-2 rounded-[12px] border border-[var(--line)] bg-white px-3">
          <Search size={16} className="text-[var(--faint)]" />
          <input className="w-full py-2.5 text-[15px] outline-none" placeholder="Search readings, videos, courses…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => <button key={k.v} type="button" onClick={() => setKind(k.v)} className={`rounded-full px-3 py-1 text-[13px] font-semibold ${kind === k.v ? "bg-[var(--ink)] text-white" : "bg-[var(--sunk)] text-[var(--soft)]"}`}>{k.label}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => setPhase("all")} className={`rounded-full px-3 py-1 text-[13px] font-semibold ${phase === "all" ? "bg-[var(--ink)] text-white" : "bg-[var(--sunk)] text-[var(--soft)]"}`}>All phases</button>
          {PHASES.map((p) => <button key={p.n} type="button" onClick={() => setPhase(p.n)} className="rounded-full px-3 py-1 text-[13px] font-semibold" style={phase === p.n ? { background: p.color, color: "#fff" } : { background: `${p.color}18`, color: p.color }}>{p.n}. {p.title}</button>)}
          <span className="flex-1" />
          <label className="flex items-center gap-2 text-[13px] text-[var(--soft)]"><input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />Hide done</label>
        </div>
      </div>
      <p className="num text-[13px] text-[var(--faint)]">{shown.length} of {items.length}</p>
      <ul className="card divide-y divide-[var(--line)]">
        {shown.map((r) => (
          <li key={r.url} className="flex items-start gap-3 px-4 py-3">
            <span className={`mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-md text-[13px] ${r.done ? "bg-[#dff1e8] text-[var(--done)]" : "bg-[var(--sunk)] text-transparent"}`}>✓</span>
            <div className="min-w-0 flex-1">
              <a href={r.url} target="_blank" rel="noreferrer" className="font-semibold hover:text-[var(--accent)] hover:underline">{r.title} ↗</a>
              <p className="mt-0.5 flex flex-wrap gap-x-2 text-[13px] text-[var(--soft)]">
                <span className="capitalize">{r.kind === "docs" ? "guide" : r.kind}</span>
                {r.note && <><span className="text-[var(--faint)]">·</span><span>{r.note}</span></>}
                <span className="text-[var(--faint)]">·</span>
                {r.weeks.map((w) => <Link key={w} href={`/week/${w}`} className="hover:text-[var(--accent)] hover:underline">wk {w}</Link>)}
              </p>
            </div>
          </li>
        ))}
        {!shown.length && <li className="px-4 py-8 text-center text-[14px] text-[var(--faint)]">Nothing matches.</li>}
      </ul>
    </div>
  );
}
