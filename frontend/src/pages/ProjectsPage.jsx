import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { createProject, deleteProject, getProjects, updateProject } from "../api/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectForm from "../components/ProjectForm.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function ProjectsPage() {
  const { canEdit } = useAuth();
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(undefined); // undefined = dicht, null = nieuw, object = wijzigen
  const [busy, setBusy] = useState(false);

  async function loadProjects(signal) {
    const data = await getProjects(signal);
    if (signal?.aborted) return;
    setProjects(data);
    setStatus(data.length ? "success" : "empty");
  }

  // Bij het openen van de pagina: lijst ophalen bij de API
  useEffect(() => {
    const controller = new AbortController();
    loadProjects(controller.signal).catch(err => {
      if (err.name !== "AbortError") {
        setError(err);
        setStatus("error");
      }
    });
    return () => controller.abort();
  }, []);

  function openForm(project) {
    setEditing(project);
    setMessage("");
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // POST (nieuw) of PUT (wijzigen)
  async function saveProject(project) {
    const isNew = editing === null;
    setBusy(true);
    setError(null);
    setMessage("");
    try {
      if (isNew) await createProject(project);
      else await updateProject(editing.id, project);
      setEditing(undefined);
      await loadProjects();
      setMessage(isNew ? "Project toegevoegd." : "Project gewijzigd.");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  // DELETE, alleen na bevestiging
  async function removeProject(project) {
    if (!window.confirm(`Project '${project.titel}' verwijderen?`)) return;
    setBusy(true);
    setError(null);
    setMessage("");
    try {
      await deleteProject(project.id);
      await loadProjects();
      setMessage("Project verwijderd.");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="projecten-titel">
      <div className="pagina-kop">
        <h2 id="projecten-titel">Projecten</h2>
        {canEdit && editing === undefined && (
          <button type="button" onClick={() => openForm(null)}>
            Nieuw project
          </button>
        )}
      </div>

      {message && (
        <p className="melding succes" role="status">
          {message}
        </p>
      )}
      <ErrorMessage error={error} />

      {canEdit && editing !== undefined && (
        <ProjectForm
          key={editing?.id ?? "nieuw"}
          project={editing}
          onSave={saveProject}
          onCancel={() => setEditing(undefined)}
          busy={busy}
        />
      )}

      {status === "loading" && <p role="status">Projecten laden…</p>}
      {status === "empty" && <p>Er zijn nog geen projecten.</p>}
      {status === "success" && (
        <div className="kaarten">
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              canEdit={canEdit}
              busy={busy}
              onEdit={openForm}
              onDelete={removeProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}