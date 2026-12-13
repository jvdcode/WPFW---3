// Eén plek voor alle fetch-verzoeken naar de API.

export class ApiError extends Error {
  constructor(status, message, fieldErrors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

// Begrijpelijke teksten per HTTP-status
const statusMessages = {
  400: "De invoer is ongeldig. Controleer de velden.",
  401: "Je bent niet ingelogd (401). Log in om deze actie uit te voeren.",
  403: "Je bent ingelogd, maar je rol mag dit niet (403). Alleen Editor en Admin mogen inhoud beheren.",
  404: "Dit item bestaat niet (meer) (404).",
};

export async function apiRequest(path, { body, ...options } = {}) {
  const headers = { ...options.headers };
  const method = (options.method ?? "GET").toUpperCase();

  // Bij een schrijfactie eerst een actueel CSRF-token ophalen en meesturen
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    const csrf = await fetch("/api/security/csrf", {
      credentials: "include",
      cache: "no-store",
      signal: options.signal,
    });
    if (!csrf.ok) {
      throw new ApiError(csrf.status, "Het beveiligingstoken kon niet worden opgehaald.");
    }
    headers["X-CSRF-TOKEN"] = (await csrf.json()).token;
  }

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const request = {
    ...options,
    credentials: "include", // stuur de Identity-cookie en de antiforgery-cookie mee
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  };

  const response = await fetch(`/api${path}`, request);

  if (!response.ok) {
    // Bij 400 stuurt ASP.NET de fouten per veld mee (ValidationProblem)
    let fieldErrors = {};
    try {
      const problem = await response.json();
      fieldErrors = problem.errors ?? {};
    } catch {
      // Geen JSON in het antwoord, bijvoorbeeld bij 401, 403 of een geweigerd CSRF-token
    }

    let message =
      statusMessages[response.status] ??
      `Er ging iets mis (${response.status}). Draait de API?`;

    // Een 400 zonder veldfouten komt van de CSRF-controle
    if (response.status === 400 && Object.keys(fieldErrors).length === 0) {
      message = "Het verzoek is geweigerd (400): het beveiligingstoken (CSRF) ontbrak of was ongeldig.";
    }

    throw new ApiError(response.status, message, fieldErrors);
  }

  return response.status === 204 ? null : response.json();
}