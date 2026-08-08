import { createClient } from "@/lib/supabaseServer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("title, excerpt")
    .eq("slug", slug)
    .single();

  if (!post) return { title: "Story not found — Amber Journal" };
  return { title: `${post.title} — Amber Journal`, description: post.excerpt };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!post) notFound();

  const date = new Date(post.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="py--130">
      <article className="container--55">
        <div className="text-center mb-10">
          <span className="inline-block bg-gold text-cream text--12 uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            {post.category}
          </span>
          <h1
            className="text--44 text-charcoal mb-4"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            {post.title}
          </h1>
          <p className="text--14 text-text-gray">{date}</p>
        </div>

        {post.cover_image_url && (
          <div className="relative w-full aspect-[16/9] rounded-card-scale overflow-hidden mb-10">
            <Image
              src={post.cover_image_url}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="prose-blog text--18">
          {post.content.split("\n").filter(Boolean).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/blogs"
            className="inline-block border border-gold text-gold hover:bg-gold hover:text-cream transition-colors text--16 px--40 py--15 rounded-full"
          >
            ← Back to all stories
          </Link>
        </div>
      </article>
    </main>
  );
}
