import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";
import TextField from "../components/TextField.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const found = {};
    if (!email.trim()) found.email = "Vul je e-mailadres in.";
    if (!password) found.password = "Vul je wachtwoord in.";
    setErrors(found);
    setError("");
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      // De API controleert het wachtwoord en zet een HttpOnly-cookie.
      // React bewaart het wachtwoord nergens.
      await login({ email: email.trim(), password });
      navigate("/projects");
    } catch (err) {
      setError(err.status === 401 ? "E-mailadres of wachtwoord is onjuist." : err.message);
      setPassword("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="smal" aria-labelledby="login-titel">
      <h2 id="login-titel">Inloggen</h2>

      {error && (
        <p className="melding fout" role="alert">
          {error}
        </p>
      )}

      <form className="formulier" onSubmit={submit} noValidate>
        <TextField
          id="login-email"
          label="E-mailadres"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <TextField
          id="login-wachtwoord"
          label="Wachtwoord"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <div className="knoppen">
          <button type="submit" disabled={busy}>
            {busy ? "Bezig met inloggen…" : "Inloggen"}
          </button>
        </div>
      </form>

      <p>
        Nog geen account? <Link to="/register">Registreer je hier</Link>.
      </p>
    </section>
  );
}