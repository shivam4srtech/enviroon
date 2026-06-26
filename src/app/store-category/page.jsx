import AllCategoriesGrid from "@/components/AllCategoriesGrid";
import { getCategories } from "@/lib/backend";

export default async function StoreCategories(){
    const categories = await getCategories();
    return(
        <>
            <AllCategoriesGrid categoriesData={categories}/>
        </>
    )
}
