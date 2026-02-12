import React from "react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  const leftColumn = projects.filter((_, index) => index % 2 === 0);
  const rightColumn = projects.filter((_, index) => index % 2 === 1);

  return (
    <>
      <div className="section-head reveal">
        <h2>Все работы</h2>
      </div>

      <div className="projects">
        <div className="projects__col">
          {leftColumn.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="projects__col">
          {rightColumn.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </>
  );
}
