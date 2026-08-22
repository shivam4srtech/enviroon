import AllStoresDirectory from "@/components/AllStoresDirectory";
import { getStores } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";

export const metadata = withIndexableMetadata({
  title: "All Stores | Enviroon",
  description: "Browse eco-friendly stores and verified coupon codes that plant trees with every purchase.",
  alternates: {
    canonical: "/stores",
  },
});

export const revalidate = 60;

export default async function AllStorePage(){
    const stores = await getStores();
    return(
        <>
            <AllStoresDirectory stores={stores}/>
        </>
    )
}
