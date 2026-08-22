import BrandBenefit from "@/components/BrandBenefit";
import EcoCTA from "@/components/EcoCTA";
import HowItWorks from "@/components/HowItWorks";
import ImpactPromise from "@/components/ImpactPromise";
import LatestEcoDeals from "@/components/LatestEcoDeals";
import HomeHero from "@/components/HomeHero";
import ImpactfulProject from "@/components/ImpactfulProject";
import TopBrand from "@/components/TopBrand";
import LatestRead from "@/components/LatestRead";
import { getHomeCatalog } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";

export const metadata = withIndexableMetadata({
  alternates: {
    canonical: "/",
  },
});

export const revalidate = 60;

export default async function Home() {
  const catalog = (await getHomeCatalog()) || {};
  const stores = catalog.stores || [];
  const coupons = catalog.coupons || [];

  return (
     <>
       {/* <HomeHero/> */}
       <HomeHero/>
       <ImpactfulProject/>
       <TopBrand brands={stores}/>
       <LatestRead/>
       <HowItWorks/>
       <ImpactPromise/>
       <LatestEcoDeals deals={coupons}/>
       <BrandBenefit/>
       <EcoCTA/>

     </>
  );
}
