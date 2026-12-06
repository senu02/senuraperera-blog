const WORDS = [
  "Web Development",
  "Technology",
  "University Life",
  "Wildlife",
  "Travel",
  "Education",
  "Fiction",
  "Continuous Learning",
];

function Row({ hidden }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span
            className="text--32 text-cream/90 whitespace-nowrap px-8"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            {w}
          </span>
          <span className="text-gold text--20">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function TopicMarquee() {
  return (
    <section className="mt-24 lg:mt-32 bg-charcoal py-7 overflow-hidden marquee-mask">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
