import React from 'react';
import Link from 'next/link';

export default function CategoryList({ categories }) {
  return (
    <section className="p-6 bg-[#FFFFFF] border border-[#D8EBDD] rounded-3xl text-left">
      <h4 className="text-xs font-black uppercase tracking-widest text-[#0B3D2E] mb-4 pb-2 border-b border-[#D8EBDD]">
        System Architecture Segments
      </h4>
      <ul className="space-y-2.5">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/blog/category/${cat.slug}`}
              className="flex items-center justify-between group text-sm font-semibold text-[#5F6B63] hover:text-[#0B3D2E] transition-colors"
            >
              <span className="group-hover:translate-x-0.5 transition-transform">
                {cat.name}
              </span>
              <span className="px-2 py-0.5 text-xs font-black text-[#1F7A4D] bg-[#EAF7EF] rounded-md">
                {cat.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}