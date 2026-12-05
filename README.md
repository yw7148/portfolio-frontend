# Youngwon Frontend

Frontend monorepo for Youngwon's services using npm Workspaces.

```text
apps/
  portfolio/     Next.js portfolio application
packages/
  auth-client/   Shared server-side OIDC and session utilities
```

Run commands from the repository root. The root lockfile manages all workspaces.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm start
```

`npm run dev` and `npm start` launch the portfolio. To target the app directly,
use `npm run dev --workspace=portfolio-frontend`.

Authentication environment variables belong to each app. See
[Portfolio setup](apps/portfolio/README.md) and
[Auth Client](packages/auth-client/README.md).

## Deployment

The existing portfolio Vercel project should use `apps/portfolio` as its Root
Directory, with access to files outside the Root Directory enabled. Vercel can
install npm workspaces using the root `package-lock.json`. Keep the project's
existing domain and environment variables.

Additional frontend applications can be introduced as separate workspaces and
deployment projects. The repository-level build runs all workspace build scripts.
