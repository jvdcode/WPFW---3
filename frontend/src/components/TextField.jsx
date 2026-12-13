// Herbruikbaar invoerveld met label en foutmelding
export default function TextField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  type = "text",
  multiline = false,
  autoComplete,
}) {
  const errorId = `${id}-fout`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  const inputProps = {
    id,
    value,
    autoComplete,
    onChange: event => onChange(event.target.value),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  };

  return (
    <div className="veld">
      <label htmlFor={id}>{label}</label>
      {hint && <p id={hintId} className="hint">{hint}</p>}
      {multiline ? (
        <textarea rows={6} {...inputProps} />
      ) : (
        <input type={type} {...inputProps} />
      )}
      {error && (
        <p id={errorId} className="veldfout">
          {error}
        </p>
      )}
    </div>
  );
}