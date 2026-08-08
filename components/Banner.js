import Link from "next/link";

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-charcoal pt--150 pb--150">
      {/* Soft gold glow accents */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-light-gold/10 blur-3xl" />

      <div className="container--70 relative text-center flex flex-col items-center">
        <span className="text--14 tracking-[0.3em] uppercase text-light-gold mb-4">
          The Journal of Senura Perera
        </span>

        <h1
          className="text--60 text-cream mb-6"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Ideas, experiences,
          <br className="hidden md:block" /> and lessons worth sharing
        </h1>

        <p className="text--18 text-ash max-w-2xl mb-10">
          A personal space where I write about software development, technology,
          university life, continuous learning, and the experiences that shape
          the way I see the world.
        </p>

        <Link
          href="/blogs"
          className="inline-block bg-gold hover:bg-soft-gold transition-colors text-cream text--16 px--40 py--15 rounded-full"
        >
          Explore my articles
        </Link>
      </div>
    </section>
  );
}
