import React from 'react';
import Link from 'next/link';

export default function BlogTags({ tags, title = "Post Tags" }) {
  return (
    <section className="p-6 bg-[#FFFFFF] border border-[#D8EBDD] rounded-3xl">
      <h4 className="text-xs font-black uppercase tracking-widest text-[#0B3D2E] mb-4 pb-2 border-b border-[#D8EBDD]">
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link
            key={tag.slug}
            href={`/blog/tags/${tag.slug}`}
            className="px-3 py-1.5 bg-[#EAF7EF] hover:bg-[#1F7A4D] text-[#1F7A4D] hover:text-[#FFFFFF] text-xs font-bold rounded-lg transition-colors border border-[#D8EBDD]/40"
          >
            #{tag.name}
          </Link>
        ))}
      </div>
    </section>
  );
}