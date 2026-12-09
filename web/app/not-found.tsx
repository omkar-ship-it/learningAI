import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="serif text-[36px] font-semibold">Not on the path</h1>
      <p className="mt-2 text-[var(--soft)]">That page doesn&apos;t exist.</p>
      <Link href="/" className="btn btn-primary mt-6">Back to the path</Link>
    </div>
  );
}
