import PostForm from "@/components/PostForm";
import { NOVEL_GENRES } from "@/lib/categories";

export default function NewNovelPage() {
  return (
    <main className="py--100">
      <div className="container--85">
        <h1
          className="text--40 text-charcoal mb-10"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          New novel
        </h1>
        <PostForm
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
