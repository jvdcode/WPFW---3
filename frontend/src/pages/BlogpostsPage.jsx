import { useEffect, useState } from "react";
import { getBlogposts } from "../api/blogposts.js";
import BlogpostCard from "../components/BlogpostCard.jsx";

export default function BlogpostsPage() {
  const [blogposts, setBlogposts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error

  // Bij het openen van de pagina: lijst ophalen bij de API
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getBlogposts(controller.signal);
        if (controller.signal.aborted) return;
        setBlogposts(data);
        setStatus(data.length ? "success" : "empty");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return (
    <section aria-labelledby="blogposts-titel">
      <h2 id="blogposts-titel">Blog</h2>

      {status === "loading" && <p role="status">Blogposts laden…</p>}
      {status === "error" && (
        <p className="melding fout" role="alert">
          De blogposts konden niet worden opgehaald. Draait de API?
        </p>
      )}
      {status === "empty" && <p>Er zijn nog geen blogposts.</p>}
      {status === "success" && (
        <div className="kaarten">
          {blogposts.map(blogpost => (
            <BlogpostCard key={blogpost.id} blogpost={blogpost} />
          ))}
        </div>
      )}
    </section>
  );
}