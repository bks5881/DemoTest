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

## Check it

```bash
pnpm check
```

This runs lint, formatting, type checks and tests for the whole workspace. CI runs the same command.

## Layout

```
apps/app/        Expo app for iOS, Android and web (routes in src/app/)
packages/core/   Pure TypeScript domain logic with Vitest tests
docs/            Product, architecture, backlog and agent prompts
```
