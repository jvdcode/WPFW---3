import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getBlogpost } from "../api/blogposts.js";
import { formatDatum } from "../utils/format.js";

export default function BlogpostPage() {
  const { blogpostId } = useParams();
  const [blogpost, setBlogpost] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | success | notfound | error

  // Draait opnieuw als het id in de URL verandert.
  // AbortController breekt een oud verzoek af, zodat altijd de gekozen blogpost verschijnt.
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const data = await getBlogpost(blogpostId, controller.signal);
        if (controller.signal.aborted) return;
        setBlogpost(data);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) return;
        setStatus(error.status === 404 ? "notfound" : "error");
      }
    }

    load();
    return () => controller.abort();
  }, [blogpostId]);

  if (status === "loading") return <p role="status">Blogpost laden…</p>;

  if (status === "notfound")
    return (
      <section>
        <p className="melding fout" role="alert">
          Blogpost niet gevonden. Hij bestaat niet of is verwijderd.
        </p>
        <Link to="/blogposts">← Terug naar de blog</Link>
      </section>
    );

  if (status === "error")
    return (
      <section>
        <p className="melding fout" role="alert">
          De blogpost kon niet worden opgehaald. Probeer het later opnieuw.
        </p>
        <Link to="/blogposts">← Terug naar de blog</Link>
      </section>
    );

  return (
    <article className="detail">
      <h2>{blogpost.titel}</h2>
      <p className="meta">Gepubliceerd op {formatDatum(blogpost.publicatiedatum)}</p>
      {blogpost.inhoud.split("\n").map((alinea, index) => (
        <p key={index}>{alinea}</p>
      ))}
      <Link to="/blogposts">← Terug naar de blog</Link>
    </article>
  );
}