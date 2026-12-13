import { useEffect, useState } from "react";
import { getProjects } from "../api/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error

  // Bij het openen van de pagina: lijst ophalen bij de API
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getProjects(controller.signal);
        if (controller.signal.aborted) return;
        setProjects(data);
        setStatus(data.length ? "success" : "empty");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return (
    <section aria-labelledby="projecten-titel">
      <h2 id="projecten-titel">Projecten</h2>

      {status === "loading" && <p role="status">Projecten laden…</p>}
      {status === "error" && (
        <p className="melding fout" role="alert">
          De projecten konden niet worden opgehaald. Draait de API?
        </p>
      )}
      {status === "empty" && <p>Er zijn nog geen projecten.</p>}
      {status === "success" && (
        <div className="kaarten">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}