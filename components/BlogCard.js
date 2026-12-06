import Link from "next/link";
import Image from "next/image";

export default function BlogCard({
  post,
  basePath = "/blogs",
  placeholder = "📰",
}) {
  const date = new Date(post.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`${basePath}/${post.slug}`}
      className="group block bg-white rounded-card-scale overflow-hidden border border-sand hover:shadow-xl transition-shadow"
    >
      <div className="relative w-full aspect-[4/3] bg-soft-gray overflow-hidden">
        {post.cover_image_url ? (
          <Image
            src={post.cover_image_url}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text--40 text-ash">
            {placeholder}
          </div>
        )}
        <span className="absolute top-4 left-4 bg-charcoal/80 text-cream text--12 uppercase tracking-wider px-3 py-1 rounded-full">
          {post.category}
        </span>
      </div>

      <div className="px--30 py--30">
        <p className="text--13 text-text-gray mb-2">{date}</p>
        <h3
          className="text--24 text-charcoal mb-3 group-hover:text-gold transition-colors"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text--15 text-light-gray line-clamp-3">
            {post.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
