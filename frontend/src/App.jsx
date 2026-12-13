import { NavLink, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <>
      <header>
        <h1>Mijn Portfolio</h1>

        <nav aria-label="Hoofdmenu">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/projects">Projecten</NavLink></li>
            <li><NavLink to="/blogposts">Blog</NavLink></li>
          </ul>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer>
        <p>&copy; 2026 Mijn Portfolio</p>
      </footer>
    </>
  );
}