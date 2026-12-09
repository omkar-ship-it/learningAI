"use server";

import { eq } from "drizzle-orm";
import { del } from "@vercel/blob";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endOwnerSession, passwordMatches, requireOwner, startOwnerSession } from "@/lib/auth";
import { ARTEFACTS, PROJECTS, WEEKS } from "@/lib/curriculum";
import { db } from "@/lib/db";
import { artefacts, notes, resourceDone, settings, weekProgress } from "@/lib/db/schema";

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const validWeek = (n: unknown) => (typeof n === "number" && WEEKS.some((w) => w.n === n) ? n : null);
const validProject = (p: unknown) => (typeof p === "string" && PROJECTS.some((x) => x.id === p) ? p : null);
const everywhere = () => revalidatePath("/", "layout");

/* ---------- sign-in ---------- */

export async function signIn(_: unknown, form: FormData): Promise<{ error?: string }> {
  // A small pause makes guessing slow without bothering a real person.
  await new Promise((r) => setTimeout(r, 400));
  if (!passwordMatches(str(form.get("password"), 200))) return { error: "That password isn't right." };
  await startOwnerSession();
  redirect(str(form.get("next"), 200).startsWith("/") ? str(form.get("next"), 200) : "/");
}

export async function signOut() {
  await endOwnerSession();
  redirect("/");
}

/* ---------- progress ---------- */

export async function setWeekStatus(week: number, status: "todo" | "doing" | "done") {
  await requireOwner();
  const n = validWeek(week);
  if (n == null || !["todo", "doing", "done"].includes(status)) throw new Error("Unknown week or status.");
  await db.insert(weekProgress).values({ week: n, status }).onConflictDoUpdate({ target: weekProgress.week, set: { status, updatedAt: new Date() } });
  everywhere();
}

export async function setWeekScore(week: number, score: number | null) {
  await requireOwner();
  const n = validWeek(week);
  if (n == null || (score != null && (score < 1 || score > 5))) throw new Error("Score is 1 to 5.");
  await db.insert(weekProgress).values({ week: n, score }).onConflictDoUpdate({ target: weekProgress.week, set: { score, updatedAt: new Date() } });
  everywhere();
}

export async function toggleResource(url: string, done: boolean) {
  await requireOwner();
  const u = str(url, 600);
  if (!/^https?:\/\//.test(u)) throw new Error("Not a link.");
  if (done) await db.insert(resourceDone).values({ url: u }).onConflictDoNothing();
  else await db.delete(resourceDone).where(eq(resourceDone.url, u));
  everywhere();
}

export async function setStartDate(date: string) {
  await requireOwner();
  const d = str(date, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error("Pick a date.");
  await db.insert(settings).values({ key: "start_date", value: d }).onConflictDoUpdate({ target: settings.key, set: { value: d } });
  everywhere();
}

/* ---------- learnings (notes) ---------- */

export type NoteInput = { id?: string; week?: number | null; project?: string | null; title: string; body: string; isPublic: boolean };

export async function saveNote(input: NoteInput) {
  await requireOwner();
  const title = str(input.title, 160);
  if (!title) throw new Error("Give it a title.");
  const values = { week: validWeek(input.week), project: validProject(input.project), title, body: str(input.body, 50_000), isPublic: Boolean(input.isPublic) };
  if (input.id) await db.update(notes).set({ ...values, updatedAt: new Date() }).where(eq(notes.id, str(input.id, 40)));
  else await db.insert(notes).values(values);
  everywhere();
}

export async function deleteNote(id: string) {
  await requireOwner();
  await db.delete(notes).where(eq(notes.id, str(id, 40)));
  everywhere();
}

/* ---------- artefacts (files and links) ---------- */

export type ArtefactInput = { week?: number | null; project?: string | null; kind: string; title: string; url: string; isLink: boolean; contentType?: string | null; size?: number | null; isPublic: boolean };

export async function addArtefact(input: ArtefactInput) {
  await requireOwner();
  const url = str(input.url, 800);
  if (!/^https?:\/\//.test(url) && !url.startsWith("/uploads/")) throw new Error("That doesn't look like a link.");
  const kinds: string[] = ["file", "link", ...ARTEFACTS.map((a) => a.id)];
  await db.insert(artefacts).values({
    week: validWeek(input.week),
    project: validProject(input.project),
    kind: kinds.includes(input.kind) ? input.kind : "file",
    title: str(input.title, 160) || "Untitled",
    url,
    isLink: Boolean(input.isLink),
    contentType: input.contentType ? str(input.contentType, 120) : null,
    size: typeof input.size === "number" ? Math.round(input.size) : null,
    isPublic: Boolean(input.isPublic),
  });
  everywhere();
}

export async function setArtefactPublic(id: string, isPublic: boolean) {
  await requireOwner();
  await db.update(artefacts).set({ isPublic }).where(eq(artefacts.id, str(id, 40)));
  everywhere();
}

export async function deleteArtefact(id: string) {
  await requireOwner();
  const [a] = await db.select().from(artefacts).where(eq(artefacts.id, str(id, 40))).limit(1);
  if (!a) return;
  await db.delete(artefacts).where(eq(artefacts.id, a.id));
  if (!a.isLink && a.url.includes(".blob.vercel-storage.com") && process.env.BLOB_READ_WRITE_TOKEN) await del(a.url).catch(() => {});
  everywhere();
}
