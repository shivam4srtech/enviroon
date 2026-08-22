import AllCategoriesGrid from "@/components/AllCategoriesGrid";
import { getCategories } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";

export const metadata = withIndexableMetadata({
  title: "Store Categories | Enviroon",
  description: "Explore coupon categories and shop brands that help plant trees with every order.",
  alternates: {
    canonical: "/store-category",
  },
});

export const revalidate = 60;

export default async function StoreCategories(){
    const categories = await getCategories();
    return(
        <>
            <AllCategoriesGrid categoriesData={categories}/>
        </>
    )
}
