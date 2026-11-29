using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using Serilog;
using Subapp2.DAL;
using Microsoft.AspNetCore.Identity;

var builder = WebApplication.CreateBuilder(args);

// Register API controllers so ASP.NET can find them and send requests to them.
// Include MVC antiforgery filters used by the cookie-authenticated API.
builder.Services.AddControllersWithViews().AddJsonOptions(options =>
{
    // When .NET turns our objects into JSON, two entities can point to each other
    // IgnoreCycles stops this from going in an endless loop and crashing the request.
    options.JsonSerializerOptions.ReferenceHandler =
        System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
});

builder.Services.AddOpenApi();

// Register the database context with SQLite
builder.Services.AddDbContext<GameDbContext>(options =>
{
    options.UseSqlite(builder.Configuration.GetConnectionString("GameDbContextConnection"));
});

// Use Identity for password hashing, login management, and role membership.
builder.Services
    .AddIdentity<IdentityUser, IdentityRole>(Options =>
    {
        Options.User.RequireUniqueEmail = true;
        Options.SignIn.RequireConfirmedAccount = false;
    })
    .AddEntityFrameworkStores<GameDbContext>();

builder.Services.ConfigureApplicationCookie(options =>
{
    // Cookies are shared across localhost ports, so distinguish this
    // application's login cookie from Subapp1's.
    options.Cookie.Name = "MonsterMunch.Subapp2.Auth";
    options.Cookie.HttpOnly = true;
});

builder.Services.AddAuthorization();
builder.Services.AddAntiforgery(options =>
{
    // React will send the request token in this header on protected POST requests.
    options.HeaderName = "X-CSRF-TOKEN";

    // Keep Subapp2's antiforgery cookie separate from Subapp1's.
    options.Cookie.Name = "MonsterMunch.Subapp2.Antiforgery";
    options.Cookie.HttpOnly = true;
});

// So the React frontend (running on another localhost port) can call the API
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
        policy.SetIsOriginAllowed(origin => new Uri(origin).Host == "localhost")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials());
});

// Repository pattern: controllers ask for IQuestionRepository and get a QuestionRepository
builder.Services.AddScoped<IQuestionRepository, QuestionRepository>();
builder.Services.AddScoped<ICategoryRepository, CategoryRepository>();
builder.Services.AddScoped<IQuizRepository, QuizRepository>();

// Write warnings, errors and information to a log file.
var loggerConfiguration = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.File($"Logs/api_{DateTime.Now:yyyyMMdd_HHmmss}.log");

var logger = loggerConfiguration.CreateLogger();
builder.Logging.AddSerilog(logger);

var app = builder.Build();

// Create the database, apply migrations and seed questions on startup
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<GameDbContext>();
    context.Database.Migrate();
    DbInit.Initialize(context, app.Environment);

    // Ensure the Admin role exists after the database migrations are applied.
    await IdentitySeeder.SeedAsync(scope.ServiceProvider);
}


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("CorsPolicy");

// Catch unexpected request failures and return a safe JSON error.
// ASP.NET Core logs the exception through the configured logging providers.
app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        await Results.Problem(
            statusCode: StatusCodes.Status500InternalServerError,
            title: "An unexpected server error occurred. Please try again.")
            .ExecuteAsync(context);
    });
});

// Serve the images stored in wwwroot to the React frontend
app.UseStaticFiles();

// Identify the logged-in user before checking endpoint access rules.
app.UseAuthentication();
app.UseAuthorization();

app.MapScalarApiReference();
app.MapControllers();

app.Run();
