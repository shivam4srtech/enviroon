import React from 'react';
import CategoryBlogs from '../../../components/blog/CategoryBlogs';
import BlogSidebar from '../../../components/blog/BlogSidebar';
import { getBlogs } from '@/lib/backend';
import { withIndexableMetadata } from '@/lib/seo';
import { mainSitePath } from '@/lib/mainSiteUrls';

export async function generateMetadata({ params }) {
  const { category } = await params;
  return withIndexableMetadata({
    title: `${category} Blog | Enviroon`,
    description: `Read ${category} articles, coupon tips, and eco shopping guides on Enviroon.`,
    alternates: {
      canonical: mainSitePath(`/blogs/${category}`),
    },
  });
}

export default async function CategoryArchivePage({ params }) {
  const resolvedParams = await params;
  const { posts, categories } = await getBlogs({ category: resolvedParams.category });
  
  return (
    <main className="min-h-screen bg-white pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 xl:gap-14 items-start">
          
          <div className="lg:col-span-7 w-full min-w-0">
            <CategoryBlogs categorySlug={resolvedParams.category} posts={posts} categories={categories} />
          </div>

          <div className="lg:col-span-3 w-full">
            <BlogSidebar categories={categories} />
          </div>

        </div>
      </div>
    </main>
  );
}
