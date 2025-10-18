# Contributing to CollabCanvas

Thanks for your interest in contributing! This repo uses an OPCODE template at the root. All application code lives inside the `app/` folder. Please run all workspace commands from within `app/` unless noted otherwise.

## Quick Start

- Node.js 18+
- pnpm 9 (recommended)
- PostgreSQL running locally or in the cloud

```bash
# Clone and enter the app workspace
git clone https://github.com/OPCODE-Open-Spring-Fest/CollabCanvas.git
cd CollabCanvas/app

# Install deps and set up DB
pnpm install
cp packages/db/.env.example packages/db/.env # if present, otherwise create it
# packages/db/.env -> DATABASE_URL="postgresql://user:pass@localhost:5432/collabcanvas"

cd packages/db
npx prisma migrate dev
npx prisma generate
cd ../..

# Run everything
pnpm dev
```

Default ports:
- Frontend: http://localhost:3000
- HTTP Backend (Express): http://localhost:4000
- WebSocket Backend (ws): ws://localhost:8080

## Repository Layout

- `app/apps/excalidraw-frontend` – Next.js UI
- `app/apps/http-backend` – Express REST API (auth, rooms)
- `app/apps/ws-backend` – WebSocket server (chat, realtime)
- `app/packages/db` – Prisma schema and client
- `app/packages/common` – Shared types and validation
- `app/packages/backend-common` – Shared backend config (JWT secret, etc.)
- `app/packages/ui` – Shared React UI components

Note: JWT secret currently lives in `app/packages/backend-common/src/index.ts` and defaults to `"123123"`. Update for local dev if needed.

## Development Workflow

- Use pnpm scripts via turborepo from `app/`:
  - `pnpm dev` – run all apps
  - `pnpm dev --filter=<package>` – run a single app
  - `pnpm build` – build all
  - `pnpm build --filter=<package>` – build one
  - `pnpm lint` – lint all packages

- Each app/package may have its own scripts (see individual `package.json`).

## Coding Standards

- TypeScript everywhere; keep strict types where practical
- Follow existing project structure and naming conventions
- Lint before pushing: `pnpm lint`
- Prefer small, focused PRs

## Commit Messages

This repo uses commitlint with conventional commits. Examples:
- feat(frontend): add rectangle tool
- fix(ws): handle leave_room null user
- docs(readme): clarify app/ workspace instructions

Use the present tense and a concise, descriptive message.

## Branching and Pull Requests

1. Fork the repo and create a feature branch from `main`:
   - `feat/<scope>` for features
   - `fix/<scope>` for bug fixes
   - `docs/<scope>` for documentation
2. Keep branches up to date with `main` (rebase preferred)
3. Open a PR with:
   - Clear description and context
   - Screenshots or recordings when UI changes
   - Any breaking changes called out
4. Ensure the project builds and runs locally before requesting review

## Issues and Discussions

- Use GitHub Issues for bugs and feature requests
- Include reproduction steps, logs, and environment details
- Tag appropriately (bug, enhancement, frontend, backend, ws, db)

## Database Changes

- Update Prisma schema in `app/packages/db/prisma/schema.prisma`
- Run `npx prisma migrate dev` and commit the generated migration folder
- Run `npx prisma generate`

## Running Only One Service

From `app/` you can run a single service:
```bash
pnpm dev --filter=excalidraw-frontend
pnpm dev --filter=http-backend
pnpm dev --filter=ws-backend
```

## Code of Conduct

This project follows a standard Code of Conduct (see `CODE_OF_CONDUCT.md`). By participating, you agree to uphold this code.

## License

Unless otherwise noted, contributions are licensed under the repository's license.
