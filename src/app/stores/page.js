import AllStoresDirectory from "@/components/AllStoresDirectory";
import { getStores } from "@/lib/backend";

export default async function AllStorePage(){
    const stores = await getStores();
    return(
        <>
            <AllStoresDirectory stores={stores}/>
        </>
    )
}
