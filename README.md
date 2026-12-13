# Portfolio – ASP.NET Core API + React

Portfolio-applicatie met projecten en blogposts. Backend in ASP.NET Core (.NET 10), frontend in React (Vite), database SQL Server. Draait lokaal of in Docker en wordt getest met GitHub Actions.

## Structuur

| Map | Inhoud |
|---|---|
| `PortfolioApi/` | Web API: Controllers → Services → Data (EF Core), DTOs, Identity met rollen, CSRF |
| `PortfolioApi.Tests/` | xUnit-tests via `WebApplicationFactory` (35 tests) |
| `frontend/` | React-app (Vite, React Router) + Nginx-configuratie |
| `docs/` | Lagendiagram, React-API-schema en architectuurschema |
| `compose.yaml` | Docker Compose: `db`, `api` en `web` |
| `.github/workflows/ci-cd.yml` | CI/CD-workflow |

![Architectuur](docs/architectuur-opdracht6.png)

## Starten met Docker (aanbevolen)

1. `Copy-Item .env.example .env` en vul eigen wachtwoorden in. `.env` staat in `.gitignore` en wordt nooit gecommit.
2. `docker compose up -d --build`
3. Open **http://localhost:8080**

`docker compose down` stopt de containers; de data blijft in het volume `portfolio-data`. Met `down -v` wordt ook de data verwijderd.

| Variabele in `.env` | Betekenis |
|---|---|
| `MSSQL_SA_PASSWORD` | Wachtwoord van SQL Server (`sa`) |
| `SEED_EDITOR_EMAIL` / `_PASSWORD` | Editor-account |
| `SEED_ADMIN_EMAIL` / `_PASSWORD` | Admin-account |

## Starten zonder Docker

Vereisten: .NET 10 SDK, Node 20.19+ of 22.12+, SQL Server Express.

```powershell
dotnet user-secrets set "SeedUsers:Editor:Email" "editor@portfolio.local" --project PortfolioApi
dotnet user-secrets set "SeedUsers:Editor:Password" "<eigen wachtwoord>" --project PortfolioApi
# idem voor SeedUsers:Admin
dotnet run --project PortfolioApi          # API op http://localhost:5225 (Swagger: /swagger)
cd frontend; npm install; npm run dev      # React op http://localhost:5173 (proxy /api → 5225)
```

Tests: `dotnet test` (gebruikt de aparte database `PortfolioDb_Test`).

## Migraties

De API voert bij het opstarten zelf de EF Core-migraties uit (`DbSeeder` → `MigrateAsync`) en maakt de rollen en seed-accounts aan. Nieuwe migratie: `dotnet ef migrations add Naam --project PortfolioApi`.

## Rollen

| Rol | Hoe | Rechten |
|---|---|---|
| Gast | Zelf registreren via `/register` | Lezen |
| Editor / Admin | Seed-accounts uit `.env` of user-secrets | Toevoegen, wijzigen, verwijderen (policy `CanEditContent`) |

Zonder login geeft een schrijfactie **401**, als Gast **403**.

## Endpoints

| Methode | Route | Toegang |
|---|---|---|
| GET | `/api/projects`, `/api/projects/{id}` | Iedereen |
| POST / PUT / DELETE | `/api/projects/{id}` | Editor, Admin |
| GET | `/api/blogposts`, `/api/blogposts/{id}` | Iedereen |
| POST / PUT / DELETE | `/api/blogposts/{id}` | Editor, Admin |
| POST | `/api/auth/register`, `/api/auth/login` | Iedereen |
| POST | `/api/auth/logout` · GET `/api/auth/me` | Ingelogd |
| GET | `/api/security/csrf` | Iedereen (geeft CSRF-token) |

## React-routes

`/` · `/projects` · `/projects/:id` · `/blogposts` · `/blogposts/:id` · `/login` · `/register` · `/rechten` (401/403/CSRF testen) · overige routes → "Pagina niet gevonden".

De frontend praat via `src/api/` met de API. Er worden geen wachtwoorden of tokens in de browser opgeslagen: inloggen gaat via een HttpOnly-cookie. Schema: [docs/react-api-schema.png](docs/react-api-schema.png).

## Beveiliging

- Cookies: `HttpOnly`, `SameSite=Lax`, en in Production `Secure` (alleen HTTPS).
- CSRF: POST, PUT en DELETE vereisen de header `X-CSRF-TOKEN` (via `GET /api/security/csrf`). Zonder geldig token → **400**.
- Geheimen: alleen in `.env`, user-secrets of GitHub secrets, nooit in de repository.

## CI/CD (GitHub Actions)

Bij elke push naar `master`:

1. **verify** – tijdelijke SQL Server-service, `dotnet test`, `npm ci` + `npm run build`
2. **publish** – images bouwen en naar Azure Container Registry pushen (tag = commit-SHA)
3. **deploy** – Azure Container Apps bijwerken

Secret: `CI_SQL_PASSWORD`. `publish` en `deploy` draaien alleen als de variabele `ENABLE_AZURE_DEPLOYMENT=true` is.

## Azure

**Status: niet uitgerold.** Mijn Azure for Students-abonnement is uitgeschakeld omdat het tegoed op is, en ik kan het niet heractiveren. De workflow en de opzet zijn wel voorbereid: ACR, Container Apps (`web` extern via HTTPS, `api` intern) en Azure SQL Database. Inloggen gaat via OIDC, en de API-instellingen zijn `ASPNETCORE_ENVIRONMENT=Production` en `ASPNETCORE_FORWARDEDHEADERS_ENABLED=true`.

## Releases

| Release | Wijziging | Workflow-run |
|---|---|---|
| 1 | Footer "versie 1" | [run](PLAK-HIER-LINK-RUN-1) |
| 2 | Footer "versie 2" – data ("Release-test") blijft bewaard | [run](PLAK-HIER-LINK-RUN-2) |