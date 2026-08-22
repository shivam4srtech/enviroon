import JoinInitiative from "@/components/JoinInitiative";
import PlantingLocations from "@/components/PlantingLocations";
import ProjectHero from "@/components/ProjectHero";
import TreeCounter from "@/components/TreeCounter";
import { getProjects } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";

export const metadata = withIndexableMetadata({
  title: "Our Project | Enviroon",
  description: "See how Enviroon turns everyday shopping into verified tree-planting impact worldwide.",
  alternates: {
    canonical: "/our-project",
  },
});

export const revalidate = 60;

export default async function OurProjectPage(){
    const projects = await getProjects();
    return(
        <>
            <ProjectHero projects={projects}/>
            <PlantingLocations projects={projects}/>
            <TreeCounter projects={projects}/>
            <JoinInitiative/>

        </>
    )
}
