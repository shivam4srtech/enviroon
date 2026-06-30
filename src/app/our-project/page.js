import JoinInitiative from "@/components/JoinInitiative";
import PlantingLocations from "@/components/PlantingLocations";
import ProjectHero from "@/components/ProjectHero";
import TreeCounter from "@/components/TreeCounter";
import { getProjects } from "@/lib/backend";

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
