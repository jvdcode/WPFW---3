import { Link } from "react-router";
import { formatDatum } from "../utils/format.js";

export default function ProjectCard({ project, canEdit, busy, onEdit, onDelete }) {
  return (
    <article className="kaart">
      <h3>{project.titel}</h3>
      <p className="meta">
        {project.categorie} · {formatDatum(project.datum)}
      </p>
      <p>{project.beschrijving}</p>

      <div className="kaart-acties">
        <Link to={`/projects/${project.id}`}>Bekijk project →</Link>

        {canEdit && (
          <div className="beheer">
            <button type="button" className="klein" onClick={() => onEdit(project)} disabled={busy}>
              Wijzigen
            </button>
            <button
              type="button"
              className="klein gevaar"
              onClick={() => onDelete(project)}
              disabled={busy}
            >
              Verwijderen
            </button>
          </div>
        )}
      </div>
    </article>
  );
}