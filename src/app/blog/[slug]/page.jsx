import React from 'react';
import { blogData, relatedPosts, tableOfContentsData } from '../../../data/blogData';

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
  // Configured to support API data hydration loops cleanly
  const currentUrl = `https://enviroon.com/blog/${blogData.slug}`;
  
  return {
    title: `${blogData.title} | Enviroon Research`,
    description: blogData.excerpt,
    alternates: {
      canonical: currentUrl,
    },
    openGraph: {
      title: blogData.title,
      description: blogData.excerpt,
      url: currentUrl,
      siteName: 'Enviroon Ecosystem Analytics',
      type: 'article',
      publishedTime: blogData.publishedAt,
      modifiedTime: blogData.updatedAt,
      authors: [blogData.author.name],
      images: [
        {
          url: blogData.featuredImage.url,
          width: 1200,
          height: 630,
          alt: blogData.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: blogData.title,
      description: blogData.excerpt,
      images: [blogData.featuredImage.url],
    },
  };
}

export default function BlogDetailPage() {
  // JSON-LD Engine Configuration mapping structural engine data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogData.title,
    "description": blogData.excerpt,
    "image": blogData.featuredImage.url,
    "datePublished": blogData.publishedAt,
    "dateModified": blogData.updatedAt,
    "author": {
      "@type": "Person",
      "name": blogData.author.name,
      "url": `https://enviroon.com${blogData.author.profileUrl}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Enviroon",
      "logo": {
        "@type": "ImageObject",
        "url": "https://enviroon.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://enviroon.com/blog/${blogData.slug}`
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
              <BlogHero post={blogData} />
              <BlogTableOfContents toc={tableOfContentsData} />
              <BlogContent />
              <BlogTags tags={blogData.tags} title="Active Ledger Assertions" />
              <BlogShareButtons 
                url={`https://enviroon.com/blog/${blogData.slug}`} 
                title={blogData.title} 
              />
              {/* <BlogAuthorBox author={blogData.author} /> */}
              <BlogFaqs faqs={blogData.faqs} />
              <RelatedPosts posts={relatedPosts} />
              {/* <BlogCommentSection /> */}
            </article>

            {/* Sticky Right Technical Core Sidebar (3 Columns) */}
            <div className="lg:col-span-3 w-full">
              <BlogSidebar />
            </div>

          </div>

        </div>
      </main>
    </>
  );
}