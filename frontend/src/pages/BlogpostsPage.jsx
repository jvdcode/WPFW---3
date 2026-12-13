import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { createBlogpost, deleteBlogpost, getBlogposts, updateBlogpost } from "../api/blogposts.js";
import BlogpostCard from "../components/BlogpostCard.jsx";
import BlogpostForm from "../components/BlogpostForm.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function BlogpostsPage() {
  const { canEdit } = useAuth();
  const [blogposts, setBlogposts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(undefined); // undefined = dicht, null = nieuw, object = wijzigen
  const [busy, setBusy] = useState(false);

  async function loadBlogposts(signal) {
    const data = await getBlogposts(signal);
    if (signal?.aborted) return;
    setBlogposts(data);
    setStatus(data.length ? "success" : "empty");
  }

  // Bij het openen van de pagina: lijst ophalen bij de API
  useEffect(() => {
    const controller = new AbortController();
    loadBlogposts(controller.signal).catch(err => {
      if (err.name !== "AbortError") {
        setError(err);
        setStatus("error");
      }
    });
    return () => controller.abort();
  }, []);

  function openForm(blogpost) {
    setEditing(blogpost);
    setMessage("");
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // POST (nieuw) of PUT (wijzigen)
  async function saveBlogpost(blogpost) {
    const isNew = editing === null;
    setBusy(true);
    setError(null);
    setMessage("");
    try {
      if (isNew) await createBlogpost(blogpost);
      else await updateBlogpost(editing.id, blogpost);
      setEditing(undefined);
      await loadBlogposts();
      setMessage(isNew ? "Blogpost toegevoegd." : "Blogpost gewijzigd.");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  // DELETE, alleen na bevestiging
  async function removeBlogpost(blogpost) {
    if (!window.confirm(`Blogpost '${blogpost.titel}' verwijderen?`)) return;
    setBusy(true);
    setError(null);
    setMessage("");
    try {
      await deleteBlogpost(blogpost.id);
      await loadBlogposts();
      setMessage("Blogpost verwijderd.");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="blogposts-titel">
      <div className="pagina-kop">
        <h2 id="blogposts-titel">Blog</h2>
        {canEdit && editing === undefined && (
          <button type="button" onClick={() => openForm(null)}>
            Nieuwe blogpost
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
        <BlogpostForm
          key={editing?.id ?? "nieuw"}
          blogpost={editing}
          onSave={saveBlogpost}
          onCancel={() => setEditing(undefined)}
          busy={busy}
        />
      )}

      {status === "loading" && <p role="status">Blogposts laden…</p>}
      {status === "empty" && <p>Er zijn nog geen blogposts.</p>}
      {status === "success" && (
        <div className="kaarten">
          {blogposts.map(blogpost => (
            <BlogpostCard
              key={blogpost.id}
              blogpost={blogpost}
              canEdit={canEdit}
              busy={busy}
              onEdit={openForm}
              onDelete={removeBlogpost}
            />
          ))}
        </div>
      )}
    </section>
  );
}