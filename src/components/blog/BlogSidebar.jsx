import React from 'react';
import SearchBox from './SearchBox';
import RecentPosts from './RecentPosts';
import PopularPosts from './PopularPosts';
import CategoryList from './CategoryList';
import BlogTags from './BlogTags';
import BlogNewsletterBox from './BlogNewsletterBox';
import { recentPosts, popularPosts, categories, tags,  } from '../../data/blogData';

export default function BlogSidebar() {
  return (
    <aside className="w-full space-y-8 lg:space-y-10">
      <SearchBox />
     
      <RecentPosts posts={recentPosts} />
      <CategoryList categories={categories} />
      <PopularPosts posts={popularPosts} />
      <BlogTags tags={tags} />
      <BlogNewsletterBox />
    </aside>
  );
}