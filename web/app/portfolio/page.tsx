import type { Metadata } from "next";
import Link from "next/link";
import { ARTEFACTS, PROJECTS } from "@/lib/curriculum";
import { getArtefacts } from "@/lib/data";
import { isOwner } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Portfolio" };

export default async function Portfolio() {
  const owner = await isOwner();
  const files = await getArtefacts(owner);
  return (
    <div className="space-y-8">
      <header className="pt-4">
        <p className="eyebrow">Portfolio</p>
        <h1 className="serif mt-2 text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">Five real-world projects</h1>
        <p className="mt-3 max-w-[680px] text-[16px] leading-relaxed text-[var(--soft)]">
          Each was chosen for what it teaches and for being real: public data, a real regulation, or one of my live products. Every project ships the same seven artefacts a strong AI product leader produces.
        </p>
      </header>
      <div className="space-y-4">
        {PROJECTS.map((p) => {
          const have = new Set(files.filter((f) => f.project === p.id).map((f) => f.kind));
          return (
            <Link key={p.id} href={`/portfolio/${p.id}`} className="card block p-6 hover:shadow-[0_10px_30px_-18px_rgba(0,0,0,.35)]">
              <p className="eyebrow">{p.code} · {p.kind} · weeks {p.weeks[0]}–{p.weeks[1]} · {p.data}</p>
              <h2 className="serif mt-2 text-[26px] font-semibold leading-snug">{p.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--soft)]">{p.problem}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {ARTEFACTS.map((a) => (
                  <span key={a.id} className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${have.has(a.id) ? "bg-[#dff1e8] text-[var(--done)]" : "bg-[var(--sunk)] text-[var(--faint)]"}`}>{have.has(a.id) ? "✓ " : ""}{a.label}</span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
