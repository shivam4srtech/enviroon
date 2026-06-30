import React from 'react';
import SearchBox from './SearchBox';
import RecentPosts from './RecentPosts';
import PopularPosts from './PopularPosts';
import CategoryList from './CategoryList';
import BlogTags from './BlogTags';
import BlogNewsletterBox from './BlogNewsletterBox';
import { recentPosts, popularPosts, categories as fallbackCategories, tags as fallbackTags } from '../../data/blogData';

function normalizePost(post) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    readingTime: post.reading_time || post.readingTime,
    date: post.published_at ? new Date(post.published_at).toISOString().slice(0, 10) : post.date,
    imageUrl: post.featured_image_url || post.featuredImage?.url || post.imageUrl || "https://images.unsplash.com/photo-1518770660439-4636190af475?w=120&auto=format&fit=crop&q=80",
  };
}

export default function BlogSidebar({ recent = recentPosts, popular = popularPosts, categories = fallbackCategories, tags = fallbackTags }) {
  const recentItems = (recent?.length ? recent : recentPosts).map(normalizePost);
  const popularItems = (popular?.length ? popular : popularPosts).map(normalizePost);
  const categoryItems = categories?.length ? categories : fallbackCategories;
  const tagItems = tags?.length ? tags : fallbackTags;
  return (
    <aside className="w-full space-y-8 lg:space-y-10">
      <SearchBox />
     
      <RecentPosts posts={recentItems} />
      <CategoryList categories={categoryItems} />
      <PopularPosts posts={popularItems} />
      <BlogTags tags={tagItems} />
      <BlogNewsletterBox />
    </aside>
  );
}
