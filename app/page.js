import ContactSection from "@/components/ContactSection";
import AboutQuote from "@/components/home/AboutQuote";
import FeaturedStory from "@/components/home/FeaturedStory";
import Hero from "@/components/home/Hero";
import NovelShelf from "@/components/home/NovelShelf";
import Reveal from "@/components/home/Reveal";
import SectionHeading from "@/components/home/SectionHeading";
import StoryCard from "@/components/home/StoryCard";
import TopicGrid from "@/components/home/TopicGrid";
import TopicMarquee from "@/components/home/TopicMarquee";
import { createClient } from "@/lib/supabaseServer";

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: posts }, { data: novels }, { data: categoryRows }, { count: novelCount }] =
    await Promise.all([
      supabase
        .from("posts")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(6),
      supabase
        .from("novels")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(4),
      supabase.from("posts").select("category").eq("published", true),
      supabase
        .from("novels")
        .select("id", { count: "exact", head: true })
        .eq("published", true),
    ]);

  const allPosts = posts || [];
  const [featured, ...latest] = allPosts;

  const counts = {};
  (categoryRows || []).forEach(({ category }) => {
    counts[category] = (counts[category] || 0) + 1;
  });
  const topics = Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  // Magazine layout (1 large + 4 small) once there are enough stories,
  // otherwise an even grid so the section never looks half-empty.
  const magazine = latest.length >= 5;
  const evenCols = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"][
    Math.min(latest.length, 3)
  ];

  const stats = [
    { label: "Stories", value: (categoryRows || []).length },
    { label: "Novels", value: novelCount || 0 },
    { label: "Topics", value: Object.keys(counts).length },
  ];

  return (
    <main>
      <Hero />
      <FeaturedStory post={featured} />

      <TopicMarquee />

      <section className="py--130">
        <div className="container--85">
          <SectionHeading
            eyebrow="Latest stories"
            title="Fresh from the journal"
            href="/blogs"
            linkLabel="View all stories"
          />

          {latest.length > 0 ? (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 ${
                magazine ? "lg:grid-cols-4" : evenCols
              }`}
            >
              {latest.map((post, i) => (
                <Reveal
                  key={post.id}
                  delay={(i % 3) * 0.1}
                  className={magazine && i === 0 ? "md:col-span-2 lg:row-span-2" : ""}
                >
                  <StoryCard post={post} index={i + 1} large={magazine && i === 0} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="text--16 text-text-gray">
              {featured
                ? "More stories are on the way. Check back soon."
                : "No stories published yet. Check back soon."}
            </p>
          )}
        </div>
      </section>

      <TopicGrid topics={topics} />
      <NovelShelf novels={novels || []} />
      <AboutQuote stats={stats} />
      <ContactSection />
    </main>
  );
}
