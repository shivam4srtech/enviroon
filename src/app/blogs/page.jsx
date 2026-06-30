import AllBlogs from "@/components/blog/AllBlogs";
import { getBlogs } from "@/lib/backend";

export default async function AllBlogsPage(){
    const { posts, categories } = await getBlogs();
    return(
        <>
          <AllBlogs posts={posts} categories={categories}/>
        </>
    )
}
