import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { formatDate, readingTime } from "@/lib/readingTime";

export default function FeaturedStory({ post }) {
  if (!post) return null;

  return (
    <section id="featured" className="relative z-20 -mt-10 lg:-mt-16 scroll-mt-28">
      <div className="container--85">
        <Reveal>
          <Link
            href={`/blogs/${post.slug}`}
            className="group grid lg:grid-cols-[1.15fr_1fr] bg-white rounded-card-scale overflow-hidden shadow-[0_30px_80px_-30px_rgba(26,22,18,0.35)] border border-sand"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[440px] bg-soft-gray overflow-hidden">
              {post.cover_image_url ? (
                <Image
                  src={post.cover_image_url}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-gold" />
              )}
              <span className="absolute top-6 left-6 bg-cream text-charcoal text--12 uppercase tracking-[0.2em] px-4 py-2 rounded-full">
                Featured story
              </span>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <div className="flex flex-wrap items-center gap-3 text--13 text-text-gray mb-5">
                <span className="text-gold uppercase tracking-[0.2em]">{post.category}</span>
                <span className="w-1 h-1 rounded-full bg-ash" />
                <span>{formatDate(post.created_at)}</span>
                <span className="w-1 h-1 rounded-full bg-ash" />
                <span>{readingTime(post.content)} min read</span>
              </div>

              <h2
                className="text--40 !leading-[1.2] text-charcoal mb-5 transition-colors group-hover:text-gold"
                style={{ fontFamily: "var(--font-cinzel)" }}
              >
                {post.title}
              </h2>

              {post.excerpt && (
                <p className="text--16 text-light-gray leading-relaxed mb-8 line-clamp-4">
                  {post.excerpt}
                </p>
              )}

              <span className="inline-flex items-center gap-3 text--15 text-charcoal font-medium">
                Read the story
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-sand transition-all group-hover:bg-gold group-hover:border-gold group-hover:text-cream group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
