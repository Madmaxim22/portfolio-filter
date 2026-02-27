import { useState } from "react";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";
import { projects } from "../data/projects";

function Portfolio() {

    const [ filter, setFilter ] = useState("All");

    const filteredProjects = 
        filter === "All" ? projects : projects.filter((p) => p.category === filter);
    
    return (    
        <>
            <Toolbar
                filters={["All", "Websites", "Flayers", "Business Cards"]}
                selected={filter}
                onSelectFilter={setFilter}
            />
            <ProjectList projects={filteredProjects} />
        </>
    )
}

export default Portfolio;