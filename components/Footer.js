import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal py--50">
      <div className="container--90 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p
            className="text--20 text-cream"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Senura Perera
          </p>

          <p className="text--13 text-ash mt-1">
            Technology, learning &amp; personal insights
          </p>
        </div>

        <nav className="flex items-center space--30">
          <Link
            href="/"
            className="text--14 text-ash hover:text-light-gold transition-colors"
          >
            Home
          </Link>

          <Link
            href="/blogs"
            className="text--14 text-ash hover:text-light-gold transition-colors"
          >
            Blogs
          </Link>

          <Link
            href="/novels"
            className="text--14 text-ash hover:text-light-gold transition-colors"
          >
            Novels
          </Link>

          <Link
            href="/contact"
            className="text--14 text-ash hover:text-light-gold transition-colors"
          >
            Contact
          </Link>
        </nav>

        <p className="text--13 text-ash">
          © {new Date().getFullYear()} Senura Perera. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
