import BrandBenefit from "@/components/BrandBenefit";
import EcoCTA from "@/components/EcoCTA";
import HomeHero from "@/components/HomeHero";
import HowItWorks from "@/components/HowItWorks";
import ImpactPromise from "@/components/ImpactPromise";
import VisionHero from "@/components/VisionHero";
import Image from "next/image";

export default function Home() {
  return (
     <>
       {/* <HomeHero/> */}
       <VisionHero/>
       <HowItWorks/>
       <ImpactPromise/>
       <BrandBenefit/>
       <EcoCTA/>

     </>
  );
}
