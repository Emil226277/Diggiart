import Link from "next/link";

const navItems = [
  { href: "#themes", label: "Temalar" },
  { href: "#how-it-works", label: "Nasıl çalışır" },
  { href: "#pricing", label: "Fiyat" },
  { href: "#faq", label: "SSS" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl font-semibold text-brand-600">
          Diggiart
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden text-sm font-medium text-ink/70 hover:text-ink sm:block"
            aria-label="Dil seç"
          >
            TR / EN
          </button>
          <Link
            href="/login"
            className="text-sm font-medium text-ink/70 hover:text-ink"
          >
            Giriş
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            Davetiyeni Oluştur
          </Link>
        </div>
      </div>
    </header>
  );
}
