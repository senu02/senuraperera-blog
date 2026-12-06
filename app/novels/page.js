import BlogGrid from "@/components/BlogGrid";
import { createClient } from "@/lib/supabaseServer";

export const metadata = {
  title: "Novels — Amber Journal",
};

export default async function NovelsPage() {
  const supabase = await createClient();
  const { data: novels } = await supabase
    .from("novels")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="py--130">
      <div className="container--85">
        <div className="text-center mb-12">
          <span className="text--14 tracking-[0.3em] uppercase text-gold mb-3 block">
            The library
          </span>
          <h1
            className="text--50 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            All novels
          </h1>
        </div>

        <BlogGrid
          posts={novels || []}
          basePath="/novels"
          placeholder="📖"
          emptyText="No novels in this genre yet."
        />
      </div>
    </main>
  );
}
