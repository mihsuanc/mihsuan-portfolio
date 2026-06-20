export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-ink/70 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-ink">Mi Hsuan&apos;s Portfolio</p>
          <p>Creative Designer for performance creative, visual systems, and brand experiences.</p>
        </div>
        <div className="flex gap-4">
          <a
            href="https://www.linkedin.com/in/mi-hsuan-chen-a79933a0/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-ink/45 transition-colors hover:text-lavender"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.42 8h4.16v15H.42V8Zm7.05 0h3.98v2.05h.06c.55-1.05 1.91-2.16 3.94-2.16 4.22 0 5 2.78 5 6.39V23h-4.15v-7.74c0-1.85-.03-4.22-2.57-4.22-2.57 0-2.96 2.01-2.96 4.08V23H6.62V8h.85Z" />
            </svg>
          </a>
          <a
            href="mailto:mihsuan.c@gmail.com"
            aria-label="Email"
            className="text-ink/45 transition-colors hover:text-lavender"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            >
              <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
