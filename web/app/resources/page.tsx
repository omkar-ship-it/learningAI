import type { Metadata } from "next";
import { ALL_RESOURCES, PROJECTS, WEEKS } from "@/lib/curriculum";
import { getDoneResources } from "@/lib/data";
import { ResourceBrowser } from "@/components/ResourceBrowser";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Resources" };

export default async function Resources() {
  const done = await getDoneResources();
  const extra = PROJECTS.flatMap((p) => p.resources.map((r) => ({ r, weeks: [p.weeks[0]] })));
  const map = new Map<string, (typeof ALL_RESOURCES)[number]>();
  for (const r of ALL_RESOURCES) map.set(r.url, { ...r, weeks: [...r.weeks] });
  for (const { r, weeks } of extra) if (!map.has(r.url)) map.set(r.url, { ...r, weeks });
  const items = [...map.values()].map((r) => ({ ...r, phases: [...new Set(r.weeks.map((w) => WEEKS.find((x) => x.n === w)!.phase))], done: done.has(r.url) }));
  return (
    <div className="space-y-6">
      <header className="pt-4">
        <p className="eyebrow">Quick access</p>
        <h1 className="serif mt-2 text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">Readings, videos and courses</h1>
        <p className="mt-3 max-w-[680px] text-[16px] text-[var(--soft)]">Every resource on the path in one place, filterable by phase and type, with the weeks that use it.</p>
      </header>
      <ResourceBrowser items={items} />
    </div>
  );
}
