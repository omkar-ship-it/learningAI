import Link from "next/link";
import { isOwner } from "@/lib/auth";
import { signOut } from "@/app/actions";

const LINKS = [
  { href: "/", label: "Path" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/resources", label: "Resources" },
  { href: "/journal", label: "Journal" },
];

export async function Nav() {
  const owner = await isOwner();
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1080px] items-center gap-6 px-5 py-3 sm:px-8">
        <Link href="/" className="serif text-[20px] font-semibold tracking-[-0.01em]">Learning AI</Link>
        <nav className="flex flex-1 items-center gap-1 overflow-x-auto text-[14px] font-medium text-[var(--soft)]">
          {LINKS.map((l) => <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 hover:bg-[var(--sunk)] hover:text-[var(--ink)]">{l.label}</Link>)}
        </nav>
        {owner ? (
          <form action={signOut} className="flex items-center gap-2">
            <span className="hidden rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--accent)] sm:inline">Editing</span>
            <button className="text-[13px] font-medium text-[var(--soft)] hover:text-[var(--ink)]">Sign out</button>
          </form>
        ) : (
          <Link href="/login" className="text-[13px] font-medium text-[var(--soft)] hover:text-[var(--ink)]">Sign in</Link>
        )}
      </div>
    </header>
  );
}
