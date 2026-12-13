import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getProject } from "../api/projects.js";
import { formatDatum } from "../utils/format.js";

export default function ProjectPage() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | success | notfound | error

  // Draait opnieuw als het id in de URL verandert.
  // AbortController breekt een oud verzoek af, zodat altijd het gekozen project verschijnt.
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const data = await getProject(projectId, controller.signal);
        if (controller.signal.aborted) return;
        setProject(data);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) return;
        setStatus(error.status === 404 ? "notfound" : "error");
      }
    }

    load();
    return () => controller.abort();
  }, [projectId]);

  if (status === "loading") return <p role="status">Project laden…</p>;

  if (status === "notfound")
    return (
      <section>
        <p className="melding fout" role="alert">
          Project niet gevonden. Het bestaat niet of is verwijderd.
        </p>
        <Link to="/projects">← Terug naar projecten</Link>
      </section>
    );

  if (status === "error")
    return (
      <section>
        <p className="melding fout" role="alert">
          Het project kon niet worden opgehaald. Probeer het later opnieuw.
        </p>
        <Link to="/projects">← Terug naar projecten</Link>
      </section>
    );

  return (
    <article className="detail">
      <h2>{project.titel}</h2>
      <p className="meta">
        {project.categorie} · {formatDatum(project.datum)}
      </p>
      <p>{project.beschrijving}</p>
      {project.gitHubUrl && (
        <p>
          <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
            Bekijk op GitHub
          </a>
        </p>
      )}
      <Link to="/projects">← Terug naar projecten</Link>
    </article>
  );
}