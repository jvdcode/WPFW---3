import { useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { testWriteAccess } from "../api/projects.js";

// Legt per HTTP-status uit wat de API besloot
const uitleg = {
  401: "401 Unauthorized: de API weet niet wie je bent. Er is geen geldige Identity-cookie meegestuurd. Log in en probeer het opnieuw.",
  403: "403 Forbidden: de API weet wie je bent (via de cookie), maar je rol voldoet niet aan de policy: alleen Editor of Admin mag schrijven.",
  400: "Je hebt schrijfrechten. De API liet het verzoek door de autorisatie en weigerde alleen de lege testinvoer (400). Er is niets opgeslagen.",
};

export default function AccessTestPage() {
  const { user } = useAuth();
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function runTest() {
    setBusy(true);
    setResult(null);
    try {
      await testWriteAccess();
      setResult({ status: 201, text: "Onverwacht: het verzoek is geslaagd." });
    } catch (err) {
      setResult({ status: err.status, text: uitleg[err.status] ?? err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="smal" aria-labelledby="rechten-titel">
      <h2 id="rechten-titel">Rechten testen</h2>
      <p>
        Deze knop stuurt een schrijfverzoek (<code>POST /api/projects</code>) naar de API. De API
        controleert zelf of je bent ingelogd en welke rol je hebt.
      </p>
      <p>
        Je bent nu:{" "}
        <strong>{user ? `${user.email} (${user.roles.join(", ")})` : "niet ingelogd"}</strong>
      </p>

      <button type="button" onClick={runTest} disabled={busy}>
        {busy ? "Bezig…" : "Test schrijfrecht"}
      </button>

      {result && (
        <div
          className={`melding ${result.status === 400 ? "succes" : "fout"}`}
          role={result.status === 400 ? "status" : "alert"}
        >
          <p>
            <strong>HTTP {result.status}</strong>
          </p>
          <p>{result.text}</p>
        </div>
      )}
    </section>
  );
}