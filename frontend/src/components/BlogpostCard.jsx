import { Link } from "react-router";
import { formatDatum } from "../utils/format.js";

// Toont alleen het begin van de inhoud in het overzicht
function samenvatting(tekst) {
  return tekst.length > 150 ? `${tekst.slice(0, 150)}…` : tekst;
}

export default function BlogpostCard({ blogpost }) {
  return (
    <article className="kaart">
      <h3>{blogpost.titel}</h3>
      <p className="meta">Gepubliceerd op {formatDatum(blogpost.publicatiedatum)}</p>
      <p>{samenvatting(blogpost.inhoud)}</p>
      <Link to={`/blogposts/${blogpost.id}`}>Lees blogpost</Link>
    </article>
  );
}