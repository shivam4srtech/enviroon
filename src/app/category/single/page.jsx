
import { redirect } from "next/navigation";
import { getCategories } from "@/lib/backend";

export default async function SingleCoupponCategoryPage(){
    const categories = await getCategories();
    redirect(categories[0] ? `/category/${categories[0].slug}` : "/store-category");
}
