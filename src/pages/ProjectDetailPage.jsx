import React from "react";
import { Link } from "react-router-dom";

export default function ProjectDetailPage({ title }) {
  return (
    <section className="info-block reveal">
      <h2>{title}</h2>
      <p>Project page is created and ready for your content.</p>
      <Link className="button" to="/projects">
        Назад к проектам
      </Link>
    </section>
  );
}
