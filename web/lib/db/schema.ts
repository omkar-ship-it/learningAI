import { boolean, index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/** Small key–value settings, e.g. the path's start date. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

/** Where each week stands, and how the teach-back went (1–5). */
export const weekProgress = pgTable("week_progress", {
  week: integer("week").primaryKey(),
  status: text("status", { enum: ["todo", "doing", "done"] }).notNull().default("todo"),
  score: integer("score"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Readings, videos and courses marked as done (by URL). */
export const resourceDone = pgTable("resource_done", {
  url: text("url").primaryKey(),
  doneAt: timestamp("done_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Learnings: notes and journal entries, attached to a week or a project. Private unless shared. */
export const notes = pgTable(
  "notes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    week: integer("week"),
    project: text("project"),
    title: text("title").notNull(),
    body: text("body").notNull().default(""),
    isPublic: boolean("is_public").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("notes_week_idx").on(t.week), index("notes_project_idx").on(t.project)]
);

/** Files and links: project artefacts (brief, eval report…) or anything for a week. */
export const artefacts = pgTable(
  "artefacts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    week: integer("week"),
    project: text("project"),
    kind: text("kind").notNull().default("file"),
    title: text("title").notNull(),
    url: text("url").notNull(),
    isLink: boolean("is_link").notNull().default(false),
    contentType: text("content_type"),
    size: integer("size"),
    isPublic: boolean("is_public").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("artefacts_week_idx").on(t.week), index("artefacts_project_idx").on(t.project)]
);
