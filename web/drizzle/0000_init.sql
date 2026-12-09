CREATE TABLE IF NOT EXISTS "settings" ("key" text PRIMARY KEY NOT NULL, "value" text NOT NULL);
CREATE TABLE IF NOT EXISTS "week_progress" ("week" integer PRIMARY KEY NOT NULL, "status" text DEFAULT 'todo' NOT NULL, "score" integer, "updated_at" timestamp with time zone DEFAULT now() NOT NULL);
CREATE TABLE IF NOT EXISTS "resource_done" ("url" text PRIMARY KEY NOT NULL, "done_at" timestamp with time zone DEFAULT now() NOT NULL);
CREATE TABLE IF NOT EXISTS "notes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "week" integer, "project" text, "title" text NOT NULL, "body" text DEFAULT '' NOT NULL,
  "is_public" boolean DEFAULT false NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL, "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "notes_week_idx" ON "notes" ("week");
CREATE INDEX IF NOT EXISTS "notes_project_idx" ON "notes" ("project");
CREATE TABLE IF NOT EXISTS "artefacts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "week" integer, "project" text, "kind" text DEFAULT 'file' NOT NULL, "title" text NOT NULL, "url" text NOT NULL,
  "is_link" boolean DEFAULT false NOT NULL, "content_type" text, "size" integer,
  "is_public" boolean DEFAULT true NOT NULL, "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "artefacts_week_idx" ON "artefacts" ("week");
CREATE INDEX IF NOT EXISTS "artefacts_project_idx" ON "artefacts" ("project");
