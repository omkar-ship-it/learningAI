import type { Metadata } from "next";
import { getNotes } from "@/lib/data";
import { isOwner } from "@/lib/auth";
import { NoteList } from "@/components/lists";
import { NoteEditor } from "@/components/owner";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Journal" };

export default async function Journal() {
  const owner = await isOwner();
  const notes = await getNotes(owner);
  return (
    <div className="space-y-6">
      <header className="pt-4">
        <p className="eyebrow">Learning journal</p>
        <h1 className="serif mt-2 text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">What I&apos;m learning</h1>
        <p className="mt-3 max-w-[680px] text-[16px] text-[var(--soft)]">Notes in my own words, newest first.{owner ? " Private notes are visible only to you." : ""}</p>
      </header>
      {owner && <NoteEditor placeholder="A general learning, not tied to one week. Markdown works." />}
      <NoteList items={notes} owner={owner} showWhere empty="Nothing shared yet." />
    </div>
  );
}
