# Trailtab

Group expense app for travellers: split trip costs, and watch the trip become a map and a game. Working name.

- What and why: [docs/PRODUCT.md](docs/PRODUCT.md)
- How it is built: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Plan and tickets: [docs/BACKLOG.md](docs/BACKLOG.md)
- Team rules for agents: [AGENTS.md](AGENTS.md), prompts in [docs/prompts/](docs/prompts/)

## Run it

Needs Node 22 or later and pnpm 10 (`corepack enable` installs the right pnpm).

```bash
pnpm install
```

```bash
pnpm dev
```

`pnpm dev` starts the app for the web; press `i` or `a` in the same terminal for an iOS simulator or Android emulator if you have one.

## Local database

Needs Docker. The first start downloads the Supabase images and takes a minute or two.

```bash
pnpm db:start
```

```bash
cp .env.example apps/app/.env.local
```

Database tests run with `pnpm db:test`.

## Check it

```bash
pnpm check
```

This runs lint, formatting, type checks and tests for the whole workspace. CI runs the same command.

End-to-end tests build the web app and drive it in Chromium against the local database, so start that first:

```bash
pnpm e2e
```

## Layout

```
apps/app/        Expo app for iOS, Android and web (routes in src/app/)
packages/core/   Pure TypeScript domain logic with Vitest tests
supabase/        Migrations, database tests and local config
e2e/             Playwright end-to-end tests
docs/            Product, architecture, backlog and agent prompts
```
