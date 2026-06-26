import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function RelatedPosts({ posts }) {
  return (
    <section className="border-t border-[#D8EBDD] pt-10 my-12">
      <h3 className="text-xl sm:text-2xl font-bold text-[#0B3D2E] tracking-tight mb-6 text-left">
        Related Environmental Analytics
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {posts.map((post) => (
          <article key={post.id} className="group bg-[#FFFFFF] border border-[#D8EBDD] rounded-3xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between text-left">
            <div>
              <div className="relative w-full h-48 bg-[#EAF7EF]">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  sizes="(max-w-640px) 100vw, 400px"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#1F7A4D]">
                  {post.date}
                </span>
                <h4 className="text-sm sm:text-lg font-bold text-[#0B3D2E] tracking-tight leading-snug group-hover:text-[#1F7A4D] transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h4>
                <p className="text-xs sm:text-sm text-[#5F6B63] font-medium line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5 pt-1">
              <Link href={`/blog/${post.slug}`} className="text-xs font-bold uppercase tracking-wider text-[#1F7A4D] inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Analyze Architecture <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}