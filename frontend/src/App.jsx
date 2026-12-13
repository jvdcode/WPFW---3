import { Link, NavLink, Route, Routes, useNavigate } from "react-router";
import { useAuth } from "./auth/AuthContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import BlogpostsPage from "./pages/BlogpostsPage.jsx";
import BlogpostPage from "./pages/BlogpostPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import AccessTestPage from "./pages/AccessTestPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  const { user, checking, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <>
      <header>
        <h1>Mijn Portfolio</h1>

        <nav aria-label="Hoofdmenu">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/projects">Projecten</NavLink></li>
            <li><NavLink to="/blogposts">Blog</NavLink></li>
            <li><NavLink to="/rechten">Rechten testen</NavLink></li>
          </ul>
        </nav>

        <div className="account">
          {checking ? null : user ? (
            <>
              <span>
                Ingelogd als <strong>{user.email}</strong> ({user.roles.join(", ")})
              </span>
              <button type="button" className="secundair" onClick={handleLogout}>
                Uitloggen
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Inloggen</Link>
              <Link to="/register">Registreren</Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectId" element={<ProjectPage />} />
          <Route path="/blogposts" element={<BlogpostsPage />} />
          <Route path="/blogposts/:blogpostId" element={<BlogpostPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/rechten" element={<AccessTestPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer>
        <p>&copy; 2026 Mijn Portfolio</p>
      </footer>
    </>
  );
}