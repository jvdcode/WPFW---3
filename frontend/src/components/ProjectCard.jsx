import { Link } from "react-router";
import { formatDatum } from "../utils/format.js";

export default function ProjectCard({ project }) {
  return (
    <article className="kaart">
      <h3>{project.titel}</h3>
      <p className="meta">
        {project.categorie} · {formatDatum(project.datum)}
      </p>
      <p>{project.beschrijving}</p>
      <Link to={`/projects/${project.id}`}>Bekijk project</Link>
    </article>
  );
}