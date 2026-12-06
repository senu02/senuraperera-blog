import Banner from "@/components/Banner";
import BlogCard from "@/components/BlogCard";
import ContactSection from "@/components/ContactSection";
import { createClient } from "@/lib/supabaseServer";
import Link from "next/link";

export default async function HomePage() {
  const supabase = await createClient();
  const [{ data: posts }, { data: novels }] = await Promise.all([
    supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(3),
    supabase
      .from("novels")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(3),
  ]);

  return (
    <main>
      <Banner />
      <section className="py--130">
        <div className="container--85">
          <div className="text-center mb-12">
            <span className="text--14 tracking-[0.3em] uppercase text-gold mb-3 block">
              Latest stories
            </span>
            <h2
              className="text--40 text-charcoal"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              From the journal
            </h2>
          </div>

          {posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 space--30 mb-12">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-center text--16 text-text-gray mb-12">
              No stories published yet — check back soon.
            </p>
          )}

          <div className="text-center">
            <Link
              href="/blogs"
              className="inline-block border border-gold text-gold hover:bg-gold hover:text-cream transition-colors text--16 px--40 py--15 rounded-full"
            >
              View all stories
            </Link>
          </div>
        </div>
      </section>
      <section className="pb--130">
        <div className="container--85">
          <div className="text-center mb-12">
            <span className="text--14 tracking-[0.3em] uppercase text-gold mb-3 block">
              Latest novels
            </span>
            <h2
              className="text--40 text-charcoal"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              From the library
            </h2>
          </div>

          {novels && novels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 space--30 mb-12">
              {novels.map((novel) => (
                <BlogCard
                  key={novel.id}
                  post={novel}
                  basePath="/novels"
                  placeholder="📖"
                />
              ))}
            </div>
          ) : (
            <p className="text-center text--16 text-text-gray mb-12">
              No novels published yet — check back soon.
            </p>
          )}

          <div className="text-center">
            <Link
              href="/novels"
              className="inline-block border border-gold text-gold hover:bg-gold hover:text-cream transition-colors text--16 px--40 py--15 rounded-full"
            >
              View all novels
            </Link>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
