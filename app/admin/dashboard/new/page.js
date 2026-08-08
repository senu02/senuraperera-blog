import PostForm from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <main className="py--100">
      <div className="container--85">
        <h1
          className="text--40 text-charcoal mb-10"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          New story
        </h1>
        <PostForm />
      </div>
    </main>
  );
}
