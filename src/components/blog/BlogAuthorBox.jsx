import React from 'react';
import Image from 'next/image';

export default function BlogAuthorBox({ author }) {
  return (
    <div className="p-6 sm:p-8 bg-[#EAF7EF]/30 border border-[#D8EBDD] rounded-3xl flex flex-col sm:flex-row items-center sm:items-start gap-5 my-12">
      <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#1F7A4D] flex-shrink-0">
        <Image
          src={author.avatar}
          alt={author.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="text-center sm:text-left space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h4 className="text-lg font-black text-[#0B3D2E]">{author.name}</h4>
          <a href={author.profileUrl} className="text-xs font-bold uppercase tracking-wider text-[#1F7A4D] hover:text-[#0B3D2E] transition-colors">
            View Research Logs →
          </a>
        </div>
        <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed font-medium">
          {author.bio}
        </p>
      </div>
    </div>
  );
}