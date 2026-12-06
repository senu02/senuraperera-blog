import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function NovelShelf({ novels }) {
  return (
    <section className="relative py--130 bg-[#1a1612] overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-gold/15 blur-[120px]" />

      <div className="container--85 relative">
        <SectionHeading
          eyebrow="The library"
          title="Original novels"
          href="/novels"
          linkLabel="All novels"
          dark
        />

        {novels.length === 0 ? (
          <p className="text--16 text-ash">New novels are on the way. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-10">
            {novels.map((novel, i) => (
              <Reveal key={novel.id} delay={i * 0.1}>
                <Link href={`/novels/${novel.slug}`} className="group block [perspective:1200px]">
                  <div className="relative aspect-[2/3] rounded-r-xl rounded-l-sm overflow-hidden shadow-[0_25px_50px_-15px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-out origin-left group-hover:[transform:rotateY(-14deg)] bg-gradient-to-br from-gold to-charcoal">
                    {novel.cover_image_url ? (
                      <Image
                        src={novel.cover_image_url}
                        alt={novel.title}
                        fill
                        sizes="(min-width: 1024px) 22vw, 45vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                        <span
                          className="text--22 text-cream"
                          style={{ fontFamily: "var(--font-cinzel)" }}
                        >
                          {novel.title}
                        </span>
                      </div>
                    )}
                    {/* book spine */}
                    <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 via-white/15 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10" />
                  </div>

                  <div className="mt-6">
                    <span className="text--12 uppercase tracking-[0.2em] text-gold">
                      {novel.category}
                    </span>
                    <h3
                      className="text--20 !leading-snug text-cream mt-2 group-hover:text-light-gold transition-colors"
                      style={{ fontFamily: "var(--font-cinzel)" }}
                    >
                      {novel.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
