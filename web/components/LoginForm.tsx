"use client";

import { useActionState } from "react";
import { signIn } from "@/app/actions";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signIn, {} as { error?: string });
  return (
    <form action={action} className="card mx-auto mt-10 max-w-[400px] space-y-4 p-6">
      <h1 className="serif text-[28px] font-semibold">Sign in to edit</h1>
      <p className="text-[14px] text-[var(--soft)]">Only the owner can update progress and upload learnings. Everyone else can browse.</p>
      <input type="hidden" name="next" value={next} />
      <input name="password" type="password" autoComplete="current-password" required autoFocus className="field" placeholder="Password" />
      {state?.error && <p className="text-[13px] text-[var(--danger)]">{state.error}</p>}
      <button className="btn btn-primary w-full" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
