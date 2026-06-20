import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <p className="mb-5 text-sm uppercase tracking-[0.18em] text-ink/50">404</p>
      <h1 className="max-w-3xl text-6xl leading-none tracking-tightish sm:text-8xl">
        This project is not in the archive.
      </h1>
      <Link href="/works" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-paper">
        Back to works
      </Link>
    </main>
  );
}
