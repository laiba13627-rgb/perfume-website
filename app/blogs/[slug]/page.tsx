import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getRelatedPosts } from "../blogData";
import ShareButtons from "./ShareButtons";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category, 3);

  return (
    <div className="min-h-screen bg-[#FDE8E9]">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <Link
          href="/blogs"
          className="text-sm text-[#8b7355] hover:text-[#2d2a26] uppercase tracking-wide mb-8 inline-block"
        >
          ← Back to Blog
        </Link>

        <p className="text-xs text-[#8b7355] uppercase tracking-wide">{post.category}</p>
        <h1 className="font-brand text-3xl md:text-4xl text-[#2d2a26] mt-1 mb-6">{post.title}</h1>

        {/* Author, date, read time, tags — 4 & 5 */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#6b655d] mb-6">
          <span>{post.author}</span>
          <time>{post.date}</time>
          <span>{post.readTimeMinutes} min read</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {post.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-full bg-[#FDECEF]/80 text-[#8b7355] text-xs">
              {tag}
            </span>
          ))}
        </div>

        <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-10 bg-[#FFE4DC]">
          <Image
            src={post.image}
            alt=""
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 672px"
            priority
          />
        </div>

        <div className="text-[#5c564f] leading-relaxed space-y-4">
          {post.content.split(/\n\n+/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* 7. Product suggestion callout */}
        {post.productSuggestion && (
          <div className="mt-10 p-5 bg-white rounded-xl border border-[#e8e0d8] shadow-sm">
            <p className="text-sm text-[#5c564f] mb-2">Pair this with</p>
            <Link
              href={post.productSuggestion.url}
              className="font-brand text-[#2d2a26] hover:text-[#8b7355] font-medium"
            >
              {post.productSuggestion.name} →
            </Link>
          </div>
        )}

        {/* 8. Social sharing */}
        <div className="mt-10 pt-8 border-t border-[#e8e0d8]">
          <p className="text-sm font-medium text-[#2d2a26] mb-3">Share this article</p>
          <ShareButtons title={post.title} image={post.image} />
        </div>

        {/* 6. Related posts */}
        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#e8e0d8]">
            <h2 className="font-brand text-2xl text-[#2d2a26] mb-6">Related posts</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blogs/${r.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden border border-[#e8e0d8] hover:shadow-lg hover:border-[#c4a77d]/40 transition-all"
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={r.image}
                      alt=""
                      fill
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-brand text-[#2d2a26] group-hover:text-[#8b7355] line-clamp-2">
                      {r.title}
                    </h3>
                    <time className="text-xs text-[#6b655d] mt-1 block">{r.date}</time>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
