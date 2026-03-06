"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BLOG_POSTS,
  BLOG_CATEGORY_OPTIONS,
  type BlogCategoryFilter,
} from "./blogData";

export default function BlogsPage() {
  const [category, setCategory] = useState<BlogCategoryFilter>("All");
  const [search, setSearch] = useState("");

  const filteredPosts = useMemo(() => {
    let list = category === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [category, search]);

  const featuredPosts = BLOG_POSTS.slice(0, 2);
  const listPosts = filteredPosts;

  return (
    <div className="min-h-screen bg-[#FDE8E9]">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <h1 className="font-brand text-4xl md:text-5xl text-[#2d2a26] mb-3 text-center">Blog</h1>
        <p className="text-[#5c564f] text-center max-w-2xl mx-auto mb-12">
          Fragrance tips, gift guides, and stories from the world of scent.
        </p>

        {/* ——— 1. Featured Blog Section ——— */}
        <div className="mb-14">
          <h2 className="font-brand text-xl text-[#2d2a26] mb-6">Featured</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-white rounded-xl overflow-hidden border border-[#e8e0d8] shadow-sm hover:shadow-lg hover:border-[#c4a77d]/40 transition-all"
              >
                <Link href={`/blogs/${post.slug}`} className="block">
                  <div className="aspect-[16/10] relative">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#8b7355] uppercase tracking-wide">{post.category}</p>
                    <h2 className="font-brand text-2xl text-[#2d2a26] mt-1 group-hover:text-[#8b7355] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-[#5c564f] mt-2 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 mt-4 text-sm text-[#6b655d]">
                      <span>{post.author}</span>
                      <span>·</span>
                      <time>{post.date}</time>
                      <span>·</span>
                      <span>{post.readTimeMinutes} min read</span>
                    </div>
                    <span className="inline-block mt-4 text-[#8b7355] font-medium text-sm hover:underline">
                      Read More →
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* ——— 2. Blog Categories / Filters + Search ——— */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-[#2d2a26] text-[#FDECEF]"
                    : "bg-white border border-[#e8e0d8] text-[#2d2a26] hover:border-[#c4a77d]/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="w-full pl-4 pr-10 py-2.5 border border-[#e8e0d8] rounded-lg bg-white text-[#2d2a26] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#c4a77d]"
            />
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b655d]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* ——— 3. Blog Thumbnails & Excerpts ——— 4. Author & Date ——— 5. Read Time & Tags ——— */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listPosts.length === 0 ? (
            <p className="col-span-full text-center text-[#5c564f] py-12">No posts match your filters.</p>
          ) : (
            listPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-xl overflow-hidden border border-[#e8e0d8] shadow-sm hover:shadow-lg hover:border-[#c4a77d]/40 transition-all flex flex-col"
              >
                <Link href={`/blogs/${post.slug}`} className="block flex-1 flex flex-col">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-[#8b7355] uppercase tracking-wide">{post.category}</p>
                    <h2 className="font-brand text-xl text-[#2d2a26] mt-1 hover:text-[#8b7355] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-[#5c564f] text-sm mt-2 line-clamp-2 flex-1">{post.excerpt}</p>
                    <div className="flex items-center gap-2 mt-3 text-sm text-[#6b655d]">
                      <span>{post.author}</span>
                      <span>·</span>
                      <time>{post.date}</time>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-xs text-[#6b655d]">
                      <span>{post.readTimeMinutes} min read</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#FDECEF]/80 text-[#8b7355] text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </article>
            ))
          )}
        </div>

        {/* ——— 9. Newsletter / Subscription ——— */}
        <div className="mt-20 mb-8 p-8 md:p-10 bg-white rounded-2xl border border-[#e8e0d8] shadow-sm text-center">
          <h2 className="font-brand text-2xl md:text-3xl text-[#2d2a26] mb-2">
            Subscribe for perfume tips & exclusive offers
          </h2>
          <p className="text-[#5c564f] mb-6 max-w-lg mx-auto">
            Get fragrance advice, new arrivals, and <strong>10% off your first order</strong> when you join our list.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 border border-[#e8e0d8] rounded-lg text-[#2d2a26] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#c4a77d]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#2d2a26] text-[#FDECEF] font-semibold rounded-lg hover:bg-[#3d3a36] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
