import { createClient } from "@/lib/supabaseServer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: novel } = await supabase
    .from("novels")
    .select("title, excerpt")
    .eq("slug", slug)
    .single();

  if (!novel) return { title: "Novel not found — Amber Journal" };
  return { title: `${novel.title} — Amber Journal`, description: novel.excerpt };
}

export default async function NovelPage({ params }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: novel } = await supabase
    .from("novels")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!novel) notFound();

  const date = new Date(novel.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="py--130">
      <article className="container--55">
        <div className="text-center mb-10">
          <span className="inline-block bg-gold text-cream text--12 uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            {novel.category}
          </span>
          <h1
            className="text--44 text-charcoal mb-4"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            {novel.title}
          </h1>
          <p className="text--14 text-text-gray">{date}</p>
        </div>

        {novel.cover_image_url && (
          <div className="relative w-full aspect-[16/9] rounded-card-scale overflow-hidden mb-10">
            <Image
              src={novel.cover_image_url}
              alt={novel.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="prose-blog text--18">
          <div dangerouslySetInnerHTML={{ __html: novel.content }} />
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/novels"
            className="inline-block border border-gold text-gold hover:bg-gold hover:text-cream transition-colors text--16 px--40 py--15 rounded-full"
          >
            ← Back to all novels
          </Link>
        </div>
      </article>
    </main>
  );
}
