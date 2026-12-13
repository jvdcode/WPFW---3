import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section>
      <h2>Pagina niet gevonden</h2>
      <p>Deze pagina bestaat niet.</p>
      <Link to="/">← Naar de homepagina</Link>
    </section>
  );
}