"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";
import { CATEGORIES } from "@/lib/categories";

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function PostForm({ initialPost }) {
  const router = useRouter();
  const supabase = createClient();
  const isEditing = Boolean(initialPost);

  const [title, setTitle] = useState(initialPost?.title || "");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [content, setContent] = useState(initialPost?.content || "");
  const [category, setCategory] = useState(initialPost?.category || CATEGORIES[0]);
  const [published, setPublished] = useState(initialPost?.published ?? true);
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(initialPost?.cover_image_url || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      let finalImageUrl = imageUrl;

      // Upload new cover image if one was selected
      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop();
        const fileName = `${Date.now()}-${slugify(title)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("blog-images")
          .upload(fileName, imageFile);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from("blog-images")
          .getPublicUrl(fileName);

        finalImageUrl = publicUrlData.publicUrl;
      }

      const payload = {
        title,
        excerpt,
        content,
        category,
        published,
        cover_image_url: finalImageUrl || null,
      };

      if (isEditing) {
        const { error: updateError } = await supabase
          .from("posts")
          .update(payload)
          .eq("id", initialPost.id);
        if (updateError) throw updateError;
      } else {
        const slug = slugify(title) + "-" + Date.now().toString().slice(-5);
        const { error: insertError } = await supabase
          .from("posts")
          .insert({ ...payload, slug });
        if (insertError) throw insertError;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space--20 max-w-2xl">
      <div>
        <label className="block text--14 text-charcoal mb-2">Title</label>
        <input
          required
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
        />
      </div>

      <div>
        <label className="block text--14 text-charcoal mb-2">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text--14 text-charcoal mb-2">
          Excerpt (short summary shown on cards)
        </label>
        <textarea
          rows={2}
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors resize-none"
        />
      </div>

      <div>
        <label className="block text--14 text-charcoal mb-2">
          Content (one paragraph per line)
        </label>
        <textarea
          required
          rows={12}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
        />
      </div>

      <div>
        <label className="block text--14 text-charcoal mb-2">
          Cover image
        </label>
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt="Current cover"
            className="w-full max-w-xs rounded-xl mb-3 object-cover"
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          className="text--14"
        />
      </div>

      <label className="flex items-center gap-3 text--16 text-charcoal cursor-pointer">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="w-5 h-5 accent-[var(--color-gold)]"
        />
        Published (visible on the site)
      </label>

      {error && (
        <p className="text--14" style={{ color: "#b3491f" }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="bg-gold hover:bg-soft-gold transition-colors text-cream text--16 py--15 rounded-full disabled:opacity-60 cursor-pointer"
      >
        {saving ? "Saving..." : isEditing ? "Update story" : "Publish story"}
      </button>
    </form>
  );
}
