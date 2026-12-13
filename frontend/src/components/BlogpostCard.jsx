import { Link } from "react-router";
import { formatDatum } from "../utils/format.js";

// Toont alleen het begin van de inhoud in het overzicht
function samenvatting(tekst) {
  return tekst.length > 150 ? `${tekst.slice(0, 150)}…` : tekst;
}

export default function BlogpostCard({ blogpost, canEdit, busy, onEdit, onDelete }) {
  return (
    <article className="kaart">
      <h3>{blogpost.titel}</h3>
      <p className="meta">Gepubliceerd op {formatDatum(blogpost.publicatiedatum)}</p>
      <p>{samenvatting(blogpost.inhoud)}</p>

      <div className="kaart-acties">
        <Link to={`/blogposts/${blogpost.id}`}>Lees blogpost →</Link>

        {canEdit && (
          <div className="beheer">
            <button type="button" className="klein" onClick={() => onEdit(blogpost)} disabled={busy}>
              Wijzigen
            </button>
            <button
              type="button"
              className="klein gevaar"
              onClick={() => onDelete(blogpost)}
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