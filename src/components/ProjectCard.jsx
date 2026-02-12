import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.linkSlug || project.slug}`}
      className="card-link"
      aria-label={`Открыть проект ${project.title}`}
    >
      <article
        className={`card card--empty reveal ${project.sizeClass}`}
        aria-label={project.title}
        role="img"
      />
    </Link>
  );
}
