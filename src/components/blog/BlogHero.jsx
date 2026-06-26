import React from 'react';
import Image from 'next/image';
import BlogMeta from './BlogMeta';

export default function BlogHero({ post }) {
  return (
    <header className="mb-8 md:mb-12">
      <div className="mb-4">
        <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F7A4D] bg-[#EAF7EF] rounded-full">
          {post.category.name}
        </span>
      </div>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B3D2E] tracking-tight leading-tight mb-6 break-words">
        {post.title}
      </h1>
      <p className="text-lg md:text-xl text-[#5F6B63] font-medium leading-relaxed mb-8 max-w-4xl">
        {post.excerpt}
      </p>
      <BlogMeta post={post} />
      <div className="relative w-full h-[240px] sm:h-[400px] md:h-[560px] rounded-3xl overflow-hidden shadow-sm border border-[#D8EBDD] mt-8">
        <Image
          src={post.featuredImage.url}
          alt={post.featuredImage.alt}
          fill
          priority
          sizes="(max-w-1024px) 100vw, 840px"
          className="object-cover"
        />
      </div>
    </header>
  );
}