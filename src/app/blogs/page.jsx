import AllBlogs from "@/components/blog/AllBlogs";
import { getBlogs } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";

export const metadata = withIndexableMetadata({
  title: "Blog | Enviroon",
  description: "Eco shopping tips, coupon guides, and sustainability stories from Enviroon.",
  alternates: {
    canonical: "/blogs",
  },
});

export const revalidate = 60;

export default async function AllBlogsPage(){
    const { posts, categories } = await getBlogs();
    return(
        <>
          <AllBlogs posts={posts} categories={categories}/>
        </>
    )
}
