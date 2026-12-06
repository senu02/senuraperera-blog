import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({ eyebrow, title, href, linkLabel, dark = false }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 mb-12 lg:mb-16">
      <div>
        <span className="flex items-center gap-3 text--13 tracking-[0.3em] uppercase text-gold mb-4">
          <span className="w-8 h-px bg-gold" />
          {eyebrow}
        </span>
        <h2
          className={`text--50 !leading-tight ${dark ? "text-cream" : "text-charcoal"}`}
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className={`group inline-flex items-center gap-3 text--15 border-b pb-1 transition-colors ${
            dark
              ? "text-cream border-cream/30 hover:text-light-gold hover:border-light-gold"
              : "text-charcoal border-charcoal/30 hover:text-gold hover:border-gold"
          }`}
        >
          {linkLabel}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
