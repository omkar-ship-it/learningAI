import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isOwner } from "@/lib/auth";

/**
 * Files go straight from the browser to Vercel Blob (so big PDFs and decks work);
 * this route only hands out a short-lived upload token, and only to the owner.
 */
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        if (!(await isOwner())) throw new Error("Sign in first.");
        return { maximumSizeInBytes: 100 * 1024 * 1024, addRandomSuffix: true };
      },
    });
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
