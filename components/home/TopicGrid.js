import Link from "next/link";
import { ArrowUpRight, CodeXml, Feather, GraduationCap, Leaf, Plane } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS = {
  Wildlife: Leaf,
  "Web Development": CodeXml,
  Education: GraduationCap,
  Travel: Plane,
};

export default function TopicGrid({ topics }) {
  if (!topics.length) return null;

  return (
    <section className="py--130 bg-cream">
      <div className="container--85">
        <SectionHeading eyebrow="Explore" title="Browse by topic" />

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${
            ["lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"][topics.length - 1]
          }`}
        >
          {topics.map(({ name, count }, i) => {
            const Icon = ICONS[name] || Feather;
            return (
              <Reveal key={name} delay={i * 0.08}>
                <Link
                  href={`/blogs?category=${encodeURIComponent(name)}`}
                  className="group relative flex flex-col justify-between h-full min-h-[220px] p-8 rounded-2xl bg-white border border-sand overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_50px_-20px_rgba(142,116,75,0.4)]"
                >
                  <div className="absolute inset-0 bg-charcoal translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

                  <div className="relative flex items-start justify-between">
                    <span className="flex items-center justify-center w-14 h-14 rounded-full bg-cream text-gold group-hover:bg-gold group-hover:text-cream transition-colors duration-500">
                      <Icon className="w-6 h-6" strokeWidth={1.5} />
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-ash group-hover:text-light-gold group-hover:rotate-45 transition-all duration-500" />
                  </div>

                  <div className="relative mt-10">
                    <h3
                      className="text--24 text-charcoal group-hover:text-cream transition-colors duration-500 mb-1"
                      style={{ fontFamily: "var(--font-cinzel)" }}
                    >
                      {name}
                    </h3>
                    <p className="text--14 text-text-gray group-hover:text-ash transition-colors duration-500">
                      {count} {count === 1 ? "story" : "stories"}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
