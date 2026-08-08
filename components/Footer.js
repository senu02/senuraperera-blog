import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal py--50">
      <div className="container--90 flex flex-col md:flex-row items-center justify-between gap-6">
        <p
          className="text--20 text-cream"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Amber Journal
        </p>
        <nav className="flex items-center space--30">
          <Link href="/" className="text--14 text-ash hover:text-light-gold transition-colors">
            Home
          </Link>
          <Link href="/blogs" className="text--14 text-ash hover:text-light-gold transition-colors">
            Blogs
          </Link>
          <Link href="/contact" className="text--14 text-ash hover:text-light-gold transition-colors">
            Contact
          </Link>
          <Link href="/admin" className="text--14 text-ash hover:text-light-gold transition-colors">
            Admin
          </Link>
        </nav>
        <p className="text--13 text-ash">
          © {new Date().getFullYear()} Amber Journal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
