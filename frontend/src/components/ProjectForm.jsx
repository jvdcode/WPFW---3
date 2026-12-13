import { useState } from "react";
import TextField from "./TextField.jsx";
import { naarDatumInput } from "../utils/format.js";

// project = null → nieuw project; project = object → bestaand project wijzigen
export default function ProjectForm({ project, onSave, onCancel, busy }) {
  const [titel, setTitel] = useState(project?.titel ?? "");
  const [beschrijving, setBeschrijving] = useState(project?.beschrijving ?? "");
  const [categorie, setCategorie] = useState(project?.categorie ?? "");
  const [gitHubUrl, setGitHubUrl] = useState(project?.gitHubUrl ?? "");
  const [datum, setDatum] = useState(naarDatumInput(project?.datum));
  const [errors, setErrors] = useState({});

  function validate() {
    const found = {};
    if (!titel.trim()) found.titel = "Vul een titel in.";
    else if (titel.trim().length > 100) found.titel = "De titel mag maximaal 100 tekens hebben.";

    if (!beschrijving.trim()) found.beschrijving = "Vul een beschrijving in.";
    else if (beschrijving.trim().length > 1000)
      found.beschrijving = "De beschrijving mag maximaal 1000 tekens hebben.";

    if (!categorie.trim()) found.categorie = "Vul een categorie in.";
    else if (categorie.trim().length > 50) found.categorie = "De categorie mag maximaal 50 tekens hebben.";

    if (gitHubUrl.trim() && !/^https?:\/\/\S+$/.test(gitHubUrl.trim()))
      found.gitHubUrl = "Vul een geldige link in die begint met http:// of https://.";

    if (!datum) found.datum = "Kies een datum.";
    return found;
  }

  async function submit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    await onSave({
      titel: titel.trim(),
      beschrijving: beschrijving.trim(),
      categorie: categorie.trim(),
      gitHubUrl: gitHubUrl.trim() || null, // leeg veld → null, anders weigert [Url] het
      datum,
    });
  }

  return (
    <form className="formulier" onSubmit={submit} noValidate>
      <h3>{project ? "Project wijzigen" : "Nieuw project"}</h3>

      <TextField id="project-titel" label="Titel" value={titel} onChange={setTitel} error={errors.titel} />
      <TextField
        id="project-beschrijving"
        label="Beschrijving"
        value={beschrijving}
        onChange={setBeschrijving}
        error={errors.beschrijving}
        multiline
      />
      <TextField
        id="project-categorie"
        label="Categorie"
        value={categorie}
        onChange={setCategorie}
        error={errors.categorie}
      />
      <TextField
        id="project-github"
        label="GitHub-link (optioneel)"
        type="url"
        value={gitHubUrl}
        onChange={setGitHubUrl}
        error={errors.gitHubUrl}
      />
      <TextField
        id="project-datum"
        label="Datum"
        type="date"
        value={datum}
        onChange={setDatum}
        error={errors.datum}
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