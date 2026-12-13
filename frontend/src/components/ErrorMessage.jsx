// Toont een foutmelding van de API, met de fouten per veld als die er zijn
export default function ErrorMessage({ error }) {
  if (!error) return null;

  const details = Object.values(error.fieldErrors ?? {}).flat();

  return (
    <div className="melding fout" role="alert">
      <p>{error.message}</p>
      {details.length > 0 && (
        <ul>
          {details.map(detail => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  );
}