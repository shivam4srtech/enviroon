import React from 'react';
import { notFound } from 'next/navigation';
import { blogData, relatedPosts, tableOfContentsData } from '../../../data/blogData';
import { getBlog } from '@/lib/backend';
import { withIndexableMetadata } from '@/lib/seo';
import { siteAssetUrl, siteUrl } from '@/lib/site';

// Reusable Subcomponent Imports
import BlogHero from '../../../components/blog/BlogHero';
import BlogContent from '../../../components/blog/BlogContent';
import BlogAuthorBox from '../../../components/blog/BlogAuthorBox';
import BlogSidebar from '../../../components/blog/BlogSidebar';
import RelatedPosts from '../../../components/blog/RelatedPosts';
import BlogTags from '../../../components/blog/BlogTags';
import BlogShareButtons from '../../../components/blog/BlogShareButtons';
import BlogFaqs from '../../../components/blog/BlogFaqs';
import BlogTableOfContents from '@/components/blog/BlogTableOfContents';

// 1. Dynamic Framework SEO Optimization Primitives
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getBlog(slug);
  const post = data?.post || (slug === blogData.slug ? blogData : null);
  if (!post) return {};
  // Configured to support API data hydration loops cleanly
  const currentUrl = new URL(`/blog/${post.slug}`, `${siteUrl}/`).toString();
  
  return withIndexableMetadata({
    title: `${post.title}`,
    description: post.excerpt,
    alternates: {
      canonical: currentUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: currentUrl,
      siteName: 'Enviroon Ecosystem Analytics',
      type: 'article',
      publishedTime: post.publishedAt || post.published_at,
      modifiedTime: post.updatedAt || post.updated_at,
      authors: [post.author?.name].filter(Boolean),
      images: [
        {
          url: post.featuredImage?.url || post.featured_image_url,
          width: 1200,
          height: 630,
          alt: post.featuredImage?.alt || post.featured_image_alt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage?.url || post.featured_image_url].filter(Boolean),
    },
  });
}

function normalizePost(post) {
  return {
    ...post,
    publishedAt: post.publishedAt || post.published_at,
    updatedAt: post.updatedAt || post.updated_at || post.published_at,
    readingTime: post.readingTime || post.reading_time,
    category: post.category || { name: post.category_name, slug: post.category_slug },
    author: {
      name: post.author?.name || post.author_name || "Enviroon Editorial",
      avatar: post.author?.avatar || post.author_avatar || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      bio: post.author?.bio || post.author_bio,
      profileUrl: post.author?.profileUrl || "/authors/enviroon-editorial",
    },
    featuredImage: {
      url: post.featuredImage?.url || post.featured_image_url || "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80",
      alt: post.featuredImage?.alt || post.featured_image_alt || post.title,
    },
    tags: post.tags || [],
    faqs: post.faqs || [],
  };
}

function normalizeRelated(post) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    date: post.published_at ? new Date(post.published_at).toISOString().slice(0, 10) : post.date,
    imageUrl: post.featured_image_url || post.featuredImage?.url || post.imageUrl || "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80",
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const data = await getBlog(slug);
  if (!data && slug !== blogData.slug) notFound();
  const post = normalizePost(data?.post || blogData);
  const sidebarData = data ? {
    recent: data.recent,
    popular: data.popular,
    categories: data.categories,
    tags: post.tags,
  } : {};
  const related = (data?.related?.length ? data.related.map(normalizeRelated) : relatedPosts);
  // JSON-LD Engine Configuration mapping structural engine data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.featuredImage.url,
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt,
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "url": `https://enviroon.com${post.author.profileUrl}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Enviroon",
      "logo": {
        "@type": "ImageObject",
        "url": siteAssetUrl("/logo.png")
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://enviroon.com/blog/${post.slug}`
    }
  };

  return (
    <>
      {/* Structural JSON-LD Script Block */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#FFFFFF] pt-24 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Layout Grid Setup: 70% left content, 30% right sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 xl:gap-14 items-start">
            
            {/* Primary Left Analytical Article Panel (7 Columns) */}
            <article className="lg:col-span-7 w-full min-w-0">
              <BlogHero post={post} />
              <BlogTableOfContents toc={tableOfContentsData} />
              <BlogContent content={post.content} />
              <BlogTags tags={post.tags} title="Active Ledger Assertions" />
              <BlogShareButtons 
                url={`https://enviroon.com/blog/${post.slug}`} 
                title={post.title} 
              />
              {/* <BlogAuthorBox author={blogData.author} /> */}
              <BlogFaqs faqs={post.faqs} />
              <RelatedPosts posts={related} />
              {/* <BlogCommentSection /> */}
            </article>

            {/* Sticky Right Technical Core Sidebar (3 Columns) */}
            <div className="lg:col-span-3 w-full">
              <BlogSidebar {...sidebarData} />
            </div>

          </div>

        </div>
      </main>
    </>
  );
}
