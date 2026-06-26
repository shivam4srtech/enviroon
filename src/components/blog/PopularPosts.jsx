import React from 'react';
import Link from 'next/link';

export default function PopularPosts({ posts }) {
  return (
    <section className="p-6 bg-[#FFFFFF] border border-[#D8EBDD] rounded-3xl text-left">
      <h4 className="text-xs font-black uppercase tracking-widest text-[#0B3D2E] mb-4 pb-2 border-b border-[#D8EBDD]">
        High-Volume Analysis Logs
      </h4>
      <div className="space-y-4">
        {posts.map((post, idx) => (
          <div key={post.id} className="flex gap-3 items-start group">
            <span className="text-xl font-black text-[#1F7A4D]/30 group-hover:text-[#1F7A4D] transition-colors leading-none w-4">
              0{idx + 1}
            </span>
            <div className="space-y-1">
              <h5 className="text-sm font-black text-[#0B3D2E] leading-snug group-hover:text-[#1F7A4D] transition-colors line-clamp-2">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h5>
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#5F6B63]">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-[#D8EBDD] rounded-full" />
                <span className="text-[#F5B942]">{post.readingTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}