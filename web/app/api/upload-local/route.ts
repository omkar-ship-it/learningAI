import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isOwner } from "@/lib/auth";

/** Local development only (no Blob store): saves into public/uploads. */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production" || process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ error: "Not available." }, { status: 404 });
  if (!(await isOwner())) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file." }, { status: 400 });
  const name = `${Date.now()}-${file.name.replace(/[^\w.-]+/g, "_")}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${name}` });
}
