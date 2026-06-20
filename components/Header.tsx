import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em]">
          Mi Hsuan&apos;s Portfolio
        </Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition-opacity hover:opacity-55">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
