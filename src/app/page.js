import BrandBenefit from "@/components/BrandBenefit";
import EcoCTA from "@/components/EcoCTA";
import HowItWorks from "@/components/HowItWorks";
import ImpactPromise from "@/components/ImpactPromise";
import LatestEcoDeals from "@/components/LatestEcoDeals";
import HomeHero from "@/components/HomeHero";
import ImpactfulProject from "@/components/ImpactfulProject";
import TopBrand from "@/components/TopBrand";
import LatestRead from "@/components/LatestRead";

export default function Home() {
  return (
     <>
       {/* <HomeHero/> */}
       <HomeHero/>
       <ImpactfulProject/>
       <TopBrand/>
       <LatestRead/>
       <HowItWorks/>
       <ImpactPromise/>
       <LatestEcoDeals/>
       <BrandBenefit/>
       <EcoCTA/>

     </>
  );
}
