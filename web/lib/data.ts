import { and, desc, eq, isNotNull, or, type SQL } from "drizzle-orm";
import { db } from "./db";
import { artefacts, notes, resourceDone, settings, weekProgress } from "./db/schema";
import { WEEKS } from "./curriculum";

export type Status = "todo" | "doing" | "done";
export type Progress = Record<number, { status: Status; score: number | null }>;
export type Note = typeof notes.$inferSelect;
export type Artefact = typeof artefacts.$inferSelect;

/** Visitors see shared things only; the owner sees everything. */
const visible = (owner: boolean, col: typeof notes.isPublic | typeof artefacts.isPublic): SQL | undefined => (owner ? undefined : eq(col, true));

export async function getProgress(): Promise<Progress> {
  const rows = await db.select().from(weekProgress);
  const out: Progress = {};
  for (const w of WEEKS) out[w.n] = { status: "todo", score: null };
  for (const r of rows) out[r.week] = { status: r.status as Status, score: r.score };
  return out;
}

export async function getDoneResources(): Promise<Set<string>> {
  return new Set((await db.select({ url: resourceDone.url }).from(resourceDone)).map((r) => r.url));
}

export async function getStartDate(): Promise<string | null> {
  const [r] = await db.select().from(settings).where(eq(settings.key, "start_date")).limit(1);
  return r?.value ?? null;
}

export async function getNotes(owner: boolean, where: { week?: number; project?: string } = {}, limit = 200): Promise<Note[]> {
  const scope = where.week != null ? eq(notes.week, where.week) : where.project ? eq(notes.project, where.project) : undefined;
  return db.select().from(notes).where(and(scope, visible(owner, notes.isPublic))).orderBy(desc(notes.createdAt)).limit(limit);
}

export async function getArtefacts(owner: boolean, where: { week?: number; project?: string } = {}): Promise<Artefact[]> {
  const scope = where.week != null ? eq(artefacts.week, where.week) : where.project ? eq(artefacts.project, where.project) : or(isNotNull(artefacts.week), isNotNull(artefacts.project));
  return db.select().from(artefacts).where(and(scope, visible(owner, artefacts.isPublic))).orderBy(desc(artefacts.createdAt));
}

/** The week to show as "this week": the first one in progress, else the first not done. */
export function currentWeek(progress: Progress) {
  const doing = WEEKS.find((w) => progress[w.n]?.status === "doing");
  return doing ?? WEEKS.find((w) => progress[w.n]?.status !== "done") ?? WEEKS[WEEKS.length - 1];
}

/** Where the calendar says I should be, from the start date. */
export function plannedWeek(start: string | null) {
  if (!start) return null;
  const days = Math.floor((Date.now() - new Date(`${start}T00:00:00`).getTime()) / 864e5);
  return days < 0 ? 0 : Math.min(26, Math.floor(days / 7) + 1);
}
