import { apiRequest } from "./client.js";

export const getProjects = signal =>
  apiRequest("/projects", { signal });

export const getProject = (id, signal) =>
  apiRequest(`/projects/${id}`, { signal });

export const createProject = project =>
  apiRequest("/projects", { method: "POST", body: project });

export const updateProject = (id, project) =>
  apiRequest(`/projects/${id}`, { method: "PUT", body: project });

export const deleteProject = id =>
  apiRequest(`/projects/${id}`, { method: "DELETE" });

// Alleen voor de pagina "Rechten testen": een schrijfverzoek met lege invoer.
// Niet ingelogd → 401, Gast → 403, Editor/Admin → 400 (lege invoer, er wordt niets opgeslagen).
export const testWriteAccess = () =>
  apiRequest("/projects", { method: "POST", body: {} });