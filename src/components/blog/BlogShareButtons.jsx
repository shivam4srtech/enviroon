'use client'
export default function BlogShareButtons({ url, title }) {
  const encodedUrl = encodeURIComponent(url || '');
  const encodedTitle = encodeURIComponent(title || '');

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-y border-[#D8EBDD] my-10 text-left">
      <div>
        <h4 className="text-sm font-black text-[#0B3D2E]">Share this post</h4>
        <p className="text-xs text-[#5F6B63] font-semibold">Share this deployment configuration across professional data networks.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#1F7A4D] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5"
        >
          LinkedIn
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#1F7A4D] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5"
        >
          X / Twitter
        </a>
        <button
          onClick={() => navigator.clipboard.writeText(url || window.location.href)}
          className="px-4 py-2 bg-[#EAF7EF] hover:bg-[#D8EBDD] text-[#1F7A4D] font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
        >
          Copy API Link
        </button>
      </div>
    </div>
  );
}