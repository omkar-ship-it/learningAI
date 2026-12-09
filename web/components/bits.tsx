import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { BookOpen, Database, FileText, GraduationCap, Link2, MonitorPlay, ScrollText, Wrench } from "lucide-react";
import { PHASES, WEEKS, type ResourceKind } from "@/lib/curriculum";
import type { Progress, Status } from "@/lib/data";

export const STATUS_LABEL: Record<Status, string> = { todo: "Not started", doing: "In progress", done: "Done" };

export function StatusPill({ status }: { status: Status }) {
  const s = { todo: "bg-[var(--sunk)] text-[var(--soft)]", doing: "bg-[#fbeedd] text-[var(--doing)]", done: "bg-[#dff1e8] text-[var(--done)]" }[status];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${s}`}>{status === "done" ? "✓ " : status === "doing" ? "● " : ""}{STATUS_LABEL[status]}</span>;
}

const KIND: Record<ResourceKind, { icon: typeof BookOpen; label: string }> = {
  video: { icon: MonitorPlay, label: "Video" },
  course: { icon: GraduationCap, label: "Course" },
  article: { icon: FileText, label: "Article" },
  book: { icon: BookOpen, label: "Book" },
  paper: { icon: ScrollText, label: "Paper" },
  docs: { icon: FileText, label: "Guide" },
  tool: { icon: Wrench, label: "Tool" },
  dataset: { icon: Database, label: "Dataset" },
};

export function KindBadge({ kind }: { kind: ResourceKind }) {
  const k = KIND[kind] ?? { icon: Link2, label: "Link" };
  const Icon = k.icon;
  return <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--faint)]"><Icon size={13} />{k.label}</span>;
}

/** All 26 weeks as one strip, coloured by phase, filled by progress. */
export function PathStrip({ progress, size = "lg" }: { progress: Progress; size?: "lg" | "sm" }) {
  return (
    <div className="flex gap-[3px]">
      {WEEKS.map((w) => {
        const p = PHASES[w.phase];
        const st = progress[w.n]?.status ?? "todo";
        return (
          <Link key={w.n} href={`/week/${w.n}`} title={`Week ${w.n}: ${w.title}`} className={`flex-1 rounded-[4px] transition-transform hover:scale-y-125 ${size === "lg" ? "h-9" : "h-3"}`}
            style={{ background: st === "done" ? p.color : st === "doing" ? `repeating-linear-gradient(135deg, ${p.color} 0 4px, ${p.color}55 4px 8px)` : `${p.color}22` }} />
        );
      })}
    </div>
  );
}

export function Markdown({ children }: { children: string }) {
  return <div className="prose-note"><ReactMarkdown components={{ a: (p) => <a {...p} target="_blank" rel="noreferrer" /> }}>{children}</ReactMarkdown></div>;
}

export function SectionTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return <div className="mb-3 flex items-end justify-between gap-3"><h2 className="serif text-[22px] font-semibold tracking-[-0.01em]">{children}</h2>{aside}</div>;
}

export const fmtDate = (d: Date | string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const fmtSize = (n: number | null) => (n == null ? "" : n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);
