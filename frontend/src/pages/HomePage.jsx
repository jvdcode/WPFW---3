import { Link } from "react-router";

export default function HomePage() {
  return (
    <section>
      <h2>Welkom op mijn portfolio</h2>
      <p>
        Mijn naam is Jorge. Ik ben een ICT-student aan De Haagse Hogeschool. Op deze website laat ik
        mijn projecten en mijn ontwikkeling zien.
      </p>
      <ul>
        <li>
          <Link to="/projects">Bekijk mijn projecten</Link>
        </li>
        <li>
          <Link to="/blogposts">Lees mijn blog</Link>
        </li>
      </ul>
    </section>
  );
}