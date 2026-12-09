import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/**
 * One owner, one password. The session is a signed expiry time in a cookie:
 * nothing to store, and changing AUTH_SECRET signs everyone out.
 */
const COOKIE = "lai_owner";
const DAYS = 30;
const secret = () => process.env.AUTH_SECRET ?? "";

const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("base64url");
const same = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

export function passwordMatches(input: string) {
  const real = process.env.OWNER_PASSWORD ?? "";
  return Boolean(real && secret()) && same(input, real);
}

export async function startOwnerSession() {
  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DAYS * 86400 });
}

export async function endOwnerSession() {
  (await cookies()).delete(COOKIE);
}

export async function isOwner() {
  if (!secret()) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  return Boolean(exp && sig && Number(exp) > Date.now() && same(sig, sign(exp)));
}

/** For every mutation: render-time hiding is not a security boundary. */
export async function requireOwner() {
  if (!(await isOwner())) throw new Error("Sign in first.");
}
