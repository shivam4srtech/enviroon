import React from 'react';
import Image from 'next/image';

export default function BlogMeta({ post }) {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6 pb-6 border-b border-[#D8EBDD] text-xs sm:text-sm font-semibold text-[#5F6B63]">
      <div className="flex items-center gap-2.5">
        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#1F7A4D]">
          <Image
            src={post.author.avatar}
            alt={post.author.name}
            fill
            className="object-cover"
          />
        </div>
        <span className="text-[#0B3D2E] font-bold">{post.author.name}</span>
      </div>
      <span className="w-1.5 h-1.5 bg-[#D8EBDD] rounded-full hidden sm:block" />
      <div>
        <span className="text-[#1A1A1A]/40 font-medium">Published:</span> {formatDate(post.publishedAt)}
      </div>
      <span className="w-1.5 h-1.5 bg-[#D8EBDD] rounded-full" />
      <div>
        <span className="text-[#1A1A1A]/40 font-medium">Updated:</span> {formatDate(post.updatedAt)}
      </div>
      <span className="w-1.5 h-1.5 bg-[#D8EBDD] rounded-full" />
      <div className="px-2 py-0.5 bg-[#FFF9EC] text-[#F5B942] rounded-md text-xs font-bold">
        {post.readingTime}
      </div>
    </div>
  );
}