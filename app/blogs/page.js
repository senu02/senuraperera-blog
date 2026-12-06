import BlogGrid from "@/components/BlogGrid";
import { createClient } from "@/lib/supabaseServer";

export const metadata = {
  title: "Blogs — Amber Journal",
};

export default async function BlogsPage({ searchParams }) {
  const { category } = (await searchParams) || {};
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="py--130">
      <div className="container--85">
        <div className="text-center mb-12">
          <span className="text--14 tracking-[0.3em] uppercase text-gold mb-3 block">
            The archive
          </span>
          <h1
            className="text--50 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            All stories
          </h1>
        </div>

        <BlogGrid posts={posts || []} initialCategory={category || "All"} />
      </div>
    </main>
  );
}
