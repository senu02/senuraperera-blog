import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-sand bg-cream/80 backdrop-blur sticky top-0 z-50">
      <div className="container--90 flex items-center justify-between py--20">
        <Link
          href="/"
          className="text-[19px] md:text--24 lg:text--28 text-charcoal whitespace-nowrap"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Senura Perera
        </Link>

        <nav className="flex items-center gap-4 md:gap-8 lg:gap-10">
          <Link
            href="/"
            className="hidden md:inline text-[14px] md:text--16 text-charcoal hover:text-gold transition-colors"
          >
            Home
          </Link>

          <Link
            href="/blogs"
            className="text-[14px] md:text--16 text-charcoal hover:text-gold transition-colors"
          >
            Blog
          </Link>

          <Link
            href="/novels"
            className="text-[14px] md:text--16 text-charcoal hover:text-gold transition-colors"
          >
            Novels
          </Link>

          <Link
            href="/contact"
            className="text-[14px] md:text--16 text-charcoal hover:text-gold transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
