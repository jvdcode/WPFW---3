using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Auth;
using PortfolioApi.Data;
using PortfolioApi.Entities;
using PortfolioApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Cookies alleen via HTTPS (Secure), behalve lokaal (Development) en in de tests (Testing)
var securePolicy = builder.Environment.IsDevelopment() || builder.Environment.IsEnvironment("Testing")
    ? CookieSecurePolicy.SameAsRequest
    : CookieSecurePolicy.Always;

// ===== 1. Services toevoegen (vóór Build) =====

// AddControllersWithViews is nodig voor het ingebouwde antiforgery-filter (zoals in MovieLab).
// Het filter controleert bij elke POST, PUT, PATCH en DELETE of er een geldig CSRF-token is.
builder.Services.AddControllersWithViews(options =>
    options.Filters.Add(new AutoValidateAntiforgeryTokenAttribute()));
builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// EnableRetryOnFailure: probeer opnieuw bij een tijdelijke verbindingsfout (handig bij Azure SQL)
builder.Services.AddDbContext<PortfolioDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("PortfolioDb"),
        sql => sql.EnableRetryOnFailure()));

// Identity met rollen, opgeslagen via EF Core in onze database
builder.Services.AddIdentityApiEndpoints<User>()
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<PortfolioDbContext>();

// De authenticatiecookie: HttpOnly en online Secure
builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Lax;
    options.Cookie.SecurePolicy = securePolicy;
});

// CSRF-bescherming: React stuurt het token mee in de header X-CSRF-TOKEN
builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "X-CSRF-TOKEN";
    options.Cookie.Name = "Portfolio.Antiforgery";
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Lax;
    options.Cookie.SecurePolicy = securePolicy;
});

builder.Services.AddAuthentication();
builder.Services.AddAuthorizationBuilder()
    .AddPolicy(Policies.CanEditContent, policy =>
        policy.RequireRole(Roles.Editor, Roles.Admin));

builder.Services.AddScoped<IProjectService, ProjectService>();
builder.Services.AddScoped<IBlogpostService, BlogpostService>();

var app = builder.Build();

await DbSeeder.SeedAsync(app.Services, app.Configuration);

// ===== 2. Middleware pipeline (ná Build) =====
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseRouting();
app.UseAuthentication();   // eerst "wie ben je?"
app.UseAuthorization();    // dan "wat mag je?"
app.MapControllers();

app.Run();

// Maakt Program zichtbaar voor het testproject (WebApplicationFactory<Program>)
public partial class Program { }