import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function RecentPosts({ posts }) {
  return (
    <section className="p-6 bg-[#FFFFFF] border border-[#D8EBDD] rounded-3xl text-left">
      <h4 className="text-xs font-black uppercase tracking-widest text-[#0B3D2E] mb-4 pb-2 border-b border-[#D8EBDD]">
        Recent Posts
      </h4>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="flex gap-3 items-start group">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#EAF7EF] flex-shrink-0 border border-[#D8EBDD]/60">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase tracking-wider text-[#1F7A4D]">
                {post.date}
              </span>
              <h5 className="text-xs  font-semibold text-[#0B3D2E] line-clamp-2 leading-snug group-hover:text-[#1F7A4D] transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}