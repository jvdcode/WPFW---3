import { useState } from "react";
import { Link } from "react-router";
import { register } from "../api/auth.js";
import TextField from "../components/TextField.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  function validate() {
    const found = {};
    if (!email.trim()) found.email = "Vul je e-mailadres in.";
    else if (!email.includes("@")) found.email = "Vul een geldig e-mailadres in.";
    if (password.length < 6) found.password = "Het wachtwoord moet minimaal 6 tekens hebben.";
    if (confirm !== password) found.confirm = "De wachtwoorden zijn niet gelijk.";
    return found;
  }

  async function submit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    setError(null);
    setSuccess("");
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      const user = await register({ email: email.trim(), password });
      setSuccess(`Account aangemaakt voor ${user.email} met de rol ${user.roles.join(", ")}.`);
      setPassword("");
      setConfirm("");
    } catch (err) {
      setError(err); // bijvoorbeeld 400: wachtwoord te zwak of e-mail al in gebruik
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="smal" aria-labelledby="register-titel">
      <h2 id="register-titel">Registreren</h2>
      <p>Een nieuw account krijgt altijd de rol Gast: je kunt alles bekijken, maar niets beheren.</p>

      {success && (
        <p className="melding succes" role="status">
          {success} <Link to="/login">Log nu in</Link>.
        </p>
      )}
      <ErrorMessage error={error} />

      <form className="formulier" onSubmit={submit} noValidate>
        <TextField
          id="register-email"
          label="E-mailadres"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <TextField
          id="register-wachtwoord"
          label="Wachtwoord"
          type="password"
          autoComplete="new-password"
          hint="Minimaal 6 tekens, met een hoofdletter, een kleine letter, een cijfer en een speciaal teken."
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <TextField
          id="register-herhaal"
          label="Herhaal wachtwoord"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
        />
        <div className="knoppen">
          <button type="submit" disabled={busy}>
            {busy ? "Bezig…" : "Account aanmaken"}
          </button>
        </div>
      </form>
    </section>
  );
}