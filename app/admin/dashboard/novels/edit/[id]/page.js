import PostForm from "@/components/PostForm";
import { NOVEL_GENRES } from "@/lib/categories";
import { createClient } from "@/lib/supabaseServer";
import { notFound } from "next/navigation";

export default async function EditNovelPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: novel } = await supabase
    .from("novels")
    .select("*")
    .eq("id", id)
    .single();

  if (!novel) notFound();

  return (
    <main className="py--100">
      <div className="container--85">
        <h1
          className="text--40 text-charcoal mb-10"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Edit novel
        </h1>
        <PostForm
          initialPost={novel}
          table="novels"
          categories={NOVEL_GENRES}
          categoryLabel="Genre"
          redirectTo="/admin/dashboard/novels"
          noun="novel"
        />
      </div>
    </main>
  );
}
