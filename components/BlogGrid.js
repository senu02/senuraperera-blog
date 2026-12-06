"use client";

import { useMemo, useState } from "react";
import BlogCard from "./BlogCard";

export default function BlogGrid({
  posts,
  initialCategory = "All",
  basePath = "/blogs",
  placeholder,
  emptyText = "No stories in this category yet.",
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  return (
    <div>
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text--14 px--20 py--10 rounded-full border transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-gold text-cream border-gold"
                : "bg-transparent text-charcoal border-sand hover:border-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text--16 text-text-gray py--60">
          {emptyText}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 space--30">
          {filtered.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              basePath={basePath}
              placeholder={placeholder}
            />
          ))}
        </div>
      )}
    </div>
  );
}
