import { redirect } from "next/navigation";
import { getStores } from "@/lib/backend";

export default async function Storepage(){
    const stores = await getStores();
    redirect(stores[0] ? `/stores/${stores[0].slug}` : "/stores");
}
