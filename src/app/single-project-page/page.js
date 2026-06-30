import ProjectFAQs from "@/components/project/ProjectFAQs";
import ProjectHeaderHero from "@/components/project/ProjectHeaderHero";
import ProjectMetricsData from "@/components/project/ProjectMetricsData";
import ProjectTimelineContent from "@/components/project/ProjectTimelineContent";

export default function SingleProjectPage(){
    return(
        <>
            <ProjectHeaderHero/>
            <ProjectMetricsData/>
            <ProjectTimelineContent/>
            <ProjectFAQs/>
        </>
    )
}