import { redirect } from "next/navigation";
import { getStores } from "@/lib/backend";
import { storeSubdomainUrl } from "@/lib/storeUrls";

export default async function Storepage(){
    const stores = await getStores();
    redirect(stores[0] ? storeSubdomainUrl(stores[0].slug) : "/stores");
}
