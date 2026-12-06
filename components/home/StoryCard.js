import Image from "next/image";
import Link from "next/link";
import { formatDate, readingTime } from "@/lib/readingTime";

export default function StoryCard({ post, index, large = false }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group flex flex-col h-full">
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-soft-gray mb-6 ${
          large ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3]"
        }`}
      >
        {post.cover_image_url ? (
          <Image
            src={post.cover_image_url}
            alt={post.title}
            fill
            sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-sand to-light-gold" />
        )}
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors" />
      </div>

      <div className="flex items-start gap-5">
        {index !== undefined && (
          <span
            className="text--28 text-light-gold leading-none pt-1"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {String(index).padStart(2, "0")}
          </span>
        )}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 text--12 uppercase tracking-[0.18em] text-text-gray mb-3">
            <span className="text-gold">{post.category}</span>
            <span>·</span>
            <span>{formatDate(post.created_at)}</span>
            <span>·</span>
            <span>{readingTime(post.content)} min</span>
          </div>
          <h3
            className={`${large ? "text--32" : "text--22"} !leading-snug text-charcoal transition-colors group-hover:text-gold`}
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_1px] bg-[position:0_100%] group-hover:bg-[length:100%_1px] transition-[background-size] duration-500">
              {post.title}
            </span>
          </h3>
          {large && post.excerpt && (
            <p className="text--16 text-light-gray mt-4 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
