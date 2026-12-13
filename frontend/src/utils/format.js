// Datum uit de API ("2026-09-15T00:00:00") netjes tonen
export function formatDatum(value) {
  return new Date(value).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Datum uit de API omzetten naar de waarde van een <input type="date">
export function naarDatumInput(value) {
  return value ? value.slice(0, 10) : "";
}