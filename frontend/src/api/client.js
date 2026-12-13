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
  const request = {
    ...options,
    credentials: "include", // stuur de Identity-cookie mee
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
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
      // Geen JSON in het antwoord, bijvoorbeeld bij 401 en 403
    }

    const message =
      statusMessages[response.status] ??
      `Er ging iets mis (${response.status}). Draait de API?`;

    throw new ApiError(response.status, message, fieldErrors);
  }

  return response.status === 204 ? null : response.json();
}