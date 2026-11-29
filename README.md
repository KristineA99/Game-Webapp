# Monster Munch

Monster Munch is an educational quiz application implemented as two independently runnable sub-applications:

- **Subapp1:** ASP.NET Core MVC with server-rendered Razor views.
- **Subapp2:** ASP.NET Core Web API with a React and TypeScript frontend.

Each application has its own database, configuration and authentication.

## Prerequisites

- .NET 10 SDK
- Node.js 24 LTS, including npm (npm is needed for Subapp2)

Extract the submitted ZIP file or clone the repository before following the instructions below.

NuGet and npm dependencies are declared in the project files and `package.json`. The startup commands restore these dependencies; individual packages do not need to be installed manually.

## Subapp1 — ASP.NET Core MVC

### Framework and dependencies

Subapp1 uses ASP.NET Core MVC, Razor views, Entity Framework Core, SQLite, ASP.NET Core Identity, Serilog and Bootstrap.

### Startup instructions

1. Open a terminal in the repository root and navigate to Subapp1:

   ```powershell
   cd Subapp1
   ```

2. Restore the dependencies:

   ```powershell
   dotnet restore
   ```

3. Start the application:

   ```powershell
   dotnet run
   ```

4. Open the application URL displayed in the terminal.

Keep the terminal running while using the application. Press `Ctrl+C` to stop it.

### Gameplay and access

Select **Game**, choose a quiz and answer its questions. Each answer displays feedback and updates the score before the player continues.

Quizzes must contain at least five questions to be playable.

Guests can play without registering. Logged-in players also have their completed results saved and can access **My Progress**, including quiz and date filters and sorting.

Administrators can manage categories, questions and quizzes through the **Admin Dashboard**.

### Configuration

- Application settings and demo administrator credentials: `Subapp1/appsettings.json`
- Development listening addresses: `Subapp1/Properties/launchSettings.json`

### Build and unit tests

From the `Subapp1` folder, build the application:

```powershell
dotnet build
```

Run the unit tests:

```powershell
dotnet test ../Subapp1.Tests/Subapp1.Tests.csproj
```

### Logging and error handling

Subapp1 uses Serilog to write server logs to `Subapp1/Logs/`.

Database changes, missing records and database failures are logged at appropriate levels. Server-side validation redisplays invalid forms with error messages.

Unexpected request exceptions are handled centrally. Development mode provides diagnostic details; outside development, the application displays an error page.

## Subapp2 — ASP.NET Core API and React SPA

### Frameworks and dependencies

- **Backend:** ASP.NET Core Web API targeting .NET 10, with Entity Framework Core, SQLite, ASP.NET Core Identity and Serilog.
- **Frontend:** React 19 with TypeScript, using Vite 8.
- **Client libraries:** React Router, TanStack Query and Bootstrap/React Bootstrap.

### Startup instructions

1. Open a terminal in the repository root and navigate to the frontend folder:

   ```powershell
   cd Subapp2/client
   ```

2. Install frontend dependencies using the committed lockfile:

   ```powershell
   npm ci
   ```

3. Restore backend dependencies:

   ```powershell
   dotnet restore ../api/api.csproj
   ```

4. Start Subapp2:

   ```powershell
   npm run dev
   ```

This command starts both:

- The API at `http://localhost:5169`
- The frontend at `http://localhost:5173`

A browser window should open automatically. Otherwise, open `http://localhost:5173`.

Keep the terminal running while using the application. Press `Ctrl+C` to stop both servers.

Do not start a separate API instance while `npm run dev` is running. If a required port is occupied, stop the existing process before restarting.

### Gameplay and access

Select **Play**, choose a quiz and answer each question. Submit the completed quiz to receive the server-calculated score.

The API validates question membership, duplicate answers, completeness and valid answer options before calculating the score. Gameplay question responses do not include correct answers.

Guests, registered players and administrators can play. Results are not saved, and leaving or refreshing the gameplay page discards the current attempt. If questions are added or removed during play, submission may be rejected with instructions to restart.

Only administrators can access category, question and quiz management through the **Admin Dashboard**.

### Configuration

- Backend settings and demo administrator credentials: `Subapp2/api/appsettings.json`
- Frontend API address: `VITE_API_URL` in `Subapp2/client/.env.development`
- API development listening address: `Subapp2/api/Properties/launchSettings.json`

The supplied configuration uses the local addresses listed above.

### Build and lint checks

Run these commands from `Subapp2/client`.

Build the frontend:

```powershell
npm run build
```

Check the frontend with ESLint:

```powershell
npm run lint
```

Build the backend:

```powershell
dotnet build ../api/api.csproj
```

The frontend build creates production files in `Subapp2/client/dist`. For the local demonstration, use `npm run dev` to start both servers.

### Logging and error handling

Subapp2 uses Serilog to write server logs to `Subapp2/api/Logs/`.

- Successful database changes and quiz scoring are logged as information.
- Rejected operations and invalid gameplay submissions are logged as warnings.
- Database exceptions are logged as errors, including exception details.

API responses distinguish invalid input (`400`), unauthenticated access (`401`), insufficient permissions (`403`), missing records (`404`) and server failures (`500`). Searches with no matches return an empty list.

The frontend displays validation and request errors, loading indicators and empty states. Unexpected request exceptions are handled centrally and return a generic `500` ProblemDetails response without exposing exception details.

## Database setup and administrator accounts

Both applications use their own SQLite database with Entity Framework Core migrations.

At startup, each application creates its database if necessary, applies pending migrations and seeds initial data when required. No separate database server or manual migration command is needed.

Each application creates the Admin role and seeds a demo administrator using the `AdminUser` configuration in its own `appsettings.json`. Use the email and password specified there to log in.

Existing accounts are preserved across restarts. Changing the configured seed password does not reset an existing account's password.

Generated database and log files are not tracked by Git.

