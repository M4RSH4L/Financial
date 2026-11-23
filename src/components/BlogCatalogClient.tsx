"use client";

import { useState } from "react";
import type { BlogPost } from "@/src/data/blog-posts";
import { BlogCard } from "./BlogSection";

const CATEGORIES: ("All" | BlogPost["category"])[] = [
  "All",
  "Budgeting",
  "Treasury",
  "Strategy",
];

export function BlogCatalogClient({ posts }: { posts: BlogPost[] }) {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? posts
      : posts.filter((post) => post.category === selected);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selected === category}
            onClick={() => setSelected(category)}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selected === category
                ? "bg-[#131313] text-white dark:bg-white dark:text-[#0B0D12]"
                : "bg-[#F7F7F7] dark:bg-[#141720] text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white border border-transparent dark:border-white/10"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
