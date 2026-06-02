import BrandBenefit from "@/components/BrandBenefit";
import EcoCTA from "@/components/EcoCTA";
import HowItWorks from "@/components/HowItWorks";
import ImpactPromise from "@/components/ImpactPromise";
import LatestEcoDeals from "@/components/LatestEcoDeals";
import VisionHero from "@/components/VisionHero";

export default function Home() {
  return (
     <>
       {/* <HomeHero/> */}
       <VisionHero/>
       <HowItWorks/>
       <ImpactPromise/>
       <LatestEcoDeals/>
       <BrandBenefit/>
       <EcoCTA/>

     </>
  );
}
