import PostForm from "@/components/PostForm";
import { createClient } from "@/lib/supabaseServer";
import { notFound } from "next/navigation";

export default async function EditPostPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (!post) notFound();

  return (
    <main className="py--100">
      <div className="container--85">
        <h1
          className="text--40 text-charcoal mb-10"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Edit story
        </h1>
        <PostForm initialPost={post} />
      </div>
    </main>
  );
}
