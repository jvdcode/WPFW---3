import { useState } from "react";
import TextField from "./TextField.jsx";
import { naarDatumInput } from "../utils/format.js";

// blogpost = null → nieuwe blogpost; blogpost = object → bestaande wijzigen
export default function BlogpostForm({ blogpost, onSave, onCancel, busy }) {
  const [titel, setTitel] = useState(blogpost?.titel ?? "");
  const [inhoud, setInhoud] = useState(blogpost?.inhoud ?? "");
  const [publicatiedatum, setPublicatiedatum] = useState(
    naarDatumInput(blogpost?.publicatiedatum)
  );
  const [errors, setErrors] = useState({});

  // Dezelfde regels als de DataAnnotations in CreateBlogpostRequest
  function validate() {
    const found = {};
    if (!titel.trim()) found.titel = "Vul een titel in.";
    else if (titel.trim().length > 100) found.titel = "De titel mag maximaal 100 tekens hebben.";

    if (!inhoud.trim()) found.inhoud = "Vul de inhoud in.";
    else if (inhoud.trim().length > 5000) found.inhoud = "De inhoud mag maximaal 5000 tekens hebben.";

    if (!publicatiedatum) found.publicatiedatum = "Kies een publicatiedatum.";
    return found;
  }

  async function submit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    await onSave({
      titel: titel.trim(),
      inhoud: inhoud.trim(),
      publicatiedatum,
    });
  }

  return (
    <form className="formulier" onSubmit={submit} noValidate>
      <h3>{blogpost ? "Blogpost wijzigen" : "Nieuwe blogpost"}</h3>

      <TextField id="blogpost-titel" label="Titel" value={titel} onChange={setTitel} error={errors.titel} />
      <TextField
        id="blogpost-inhoud"
        label="Inhoud"
        value={inhoud}
        onChange={setInhoud}
        error={errors.inhoud}
        multiline
      />
      <TextField
        id="blogpost-datum"
        label="Publicatiedatum"
        type="date"
        value={publicatiedatum}
        onChange={setPublicatiedatum}
        error={errors.publicatiedatum}
      />

      <div className="knoppen">
        <button type="submit" disabled={busy}>
          {busy ? "Bezig met opslaan…" : "Opslaan"}
        </button>
        <button type="button" className="secundair" onClick={onCancel} disabled={busy}>
          Annuleren
        </button>
      </div>
    </form>
  );
}