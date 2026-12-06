import Link from "next/link";
import { Quote } from "lucide-react";
import Reveal from "./Reveal";

export default function AboutQuote({ stats }) {
  return (
    <section className="py--130 relative overflow-hidden">
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 top-1/2 -translate-y-1/2 text-[28vw] leading-none text-sand/40"
        style={{ fontFamily: "var(--font-cinzel)" }}
      >
        SP
      </span>

      <div className="container--85 relative grid lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 items-center">
        <Reveal>
          <Quote className="w-12 h-12 text-gold mb-8" strokeWidth={1.25} />
          <blockquote
            className="text--50 !leading-[1.25] text-charcoal italic mb-8"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            The best way to predict the future is to build it.
          </blockquote>
          <p className="flex items-center gap-4 text--15 tracking-[0.2em] uppercase text-gold">
            <span className="w-10 h-px bg-gold" />
            Senura Perera
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text--18 text-light-gray leading-relaxed mb-10">
            This journal is where I slow down and write things through: the
            code I&apos;m building, what I&apos;m learning at university, places
            I&apos;ve been and the stories I can&apos;t stop thinking about.
            Stay curious, keep building.
          </p>

          <dl className="grid grid-cols-3 gap-6 border-t border-sand pt-8 mb-10">
            {stats.map(({ label, value }) => (
              <div key={label}>
                <dt className="text--13 text-text-gray uppercase tracking-[0.15em] mb-2">
                  {label}
                </dt>
                <dd
                  className="text--44 !leading-none text-charcoal"
                  style={{ fontFamily: "var(--font-cinzel)" }}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-charcoal hover:bg-gold text-cream text--15 px-8 py-4 rounded-full transition-colors"
          >
            Say hello
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
