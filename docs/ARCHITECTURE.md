# Architecture

Owned by the tech lead. Engineers propose changes by pull request with an ADR in `docs/adr/`.

## Shape

One app, three targets. A single Expo (React Native) codebase ships to iOS, Android and the web. The web build is also the installable web app and is what invite links open, so a friend can join a trip without installing anything.

```
apps/app/            Expo app (iOS, Android, web)
  src/app/           Routes (Expo Router). Thin files only.
  src/features/      One folder per feature: screens, components, hooks
  src/data/          Query and mutation hooks, offline queue, Supabase client
  src/ui/            Shared components and theme
  src/platform/      Adapters for native-only capabilities, each with a web fallback
  src/flags.ts       Feature flags
  src/strings.ts     All user-facing text
packages/core/       Pure TypeScript domain logic. No React, no network, no clock.
supabase/            Migrations, security rules, seed data, server functions
e2e/                 Playwright tests against the web build
docs/                Product, architecture, backlog, ADRs, prompts
```

## Stack

| Concern      | Choice                                                                                    | Reason                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Language     | TypeScript, strict                                                                        | One language across app, logic and tests                                                   |
| App          | Expo with Expo Router                                                                     | One codebase for stores and web; agents can verify on web                                  |
| Workspace    | pnpm workspaces                                                                           | Simple, fast, well supported by Expo                                                       |
| Backend      | Supabase: Postgres, Auth, Realtime                                                        | Sign-in, row-level security and live updates with almost no server code and low fixed cost |
| Server state | TanStack Query with a persisted cache and persisted mutation queue                        | Offline logging and later sync on all three targets without a second database              |
| Domain logic | `packages/core`, tested with Vitest                                                       | Money and split rules must be exact and are cheapest to test as pure functions             |
| Maps         | MapLibre (native library on phones, MapLibre GL JS on web) behind one `TripMap` component | No per-load fee                                                                            |
| Purchases    | RevenueCat, one non-consumable product                                                    | Handles both stores; added in the last milestone                                           |
| CI           | GitHub Actions                                                                            | Lint, types, tests, migrations, end-to-end on every pull request                           |
| Web hosting  | Vercel                                                                                    | Preview deployment per pull request for review and demos                                   |

At bootstrap (ticket T-001) use the latest stable release of each tool, pin the versions, and list them at the bottom of this file. The choices of map tiles provider and exchange-rate source are made by ADR in the tickets that first need them; both must be free at our scale.

## Domain rules that must hold everywhere

- **Money** is an integer count of minor units plus an ISO currency code. Never a float. Currencies with zero or three decimals are handled by a table in `packages/core`.
- **Splits** always sum exactly to the expense amount. Rounding leftovers are assigned by a fixed, tested rule (largest remainder, ties by member order).
- **Exchange rates** are captured when the expense is logged and stored on the expense. Balances are computed in the trip's base currency from stored values, so past balances never shift when rates move.
- **Identifiers** are UUIDs created on the device, so an expense can exist offline before the server has seen it.
- **Deletes** are soft (`deleted_at`), so an offline device learns about them on sync.
- **Conflicts** are resolved per row by latest `updated_at`. Expenses are small and rarely edited by two people at once, so this is enough for the first release.
- **Time** is stored in UTC with the local offset recorded, so the timeline shows the day the traveller experienced.
- **`packages/core` is pure.** Current time, random numbers and locale are passed in as arguments. That keeps every rule testable.

## Data model

All tables have `id`, `created_at`, `updated_at`; trip data also has `deleted_at`.

| Table               | Key columns                                                                                                                                                                                     | Notes                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `profiles`          | `id` (auth user), `display_name`, `has_lifetime`                                                                                                                                                | One per signed-in or guest user                          |
| `trips`             | `name`, `base_currency`, `start_date`, `end_date`, `created_by`, `invite_code`                                                                                                                  | `invite_code` is long and random                         |
| `trip_members`      | `trip_id`, `user_id` (nullable), `display_name`, `role`                                                                                                                                         | Null `user_id` means a placeholder waiting to be claimed |
| `expenses`          | `trip_id`, `paid_by` (member), `amount_minor`, `currency`, `rate_to_base`, `amount_base_minor`, `category`, `note`, `occurred_at`, `utc_offset_min`, `lat`, `lng`, `place_name`, `country_code` | Place fields are optional                                |
| `expense_shares`    | `expense_id`, `member_id`, `share_minor`                                                                                                                                                        | Sum equals `amount_minor`                                |
| `settlements`       | `trip_id`, `from_member`, `to_member`, `amount_minor`, `currency`, `settled_at`                                                                                                                 | A recorded payment between members                       |
| `quest_completions` | `trip_id`, `member_id`, `quest_code`, `expense_id`, `points`, `completed_at`                                                                                                                    | The quest catalogue itself is code in `packages/core`    |

## Security

- Row-level security on every table. The rule is always some form of "the caller is a member of this row's trip".
- Joining is a server function `join_trip(invite_code, display_name, claim_member_id)`; it is the only way to become a member of a trip you did not create.
- Guests use Supabase anonymous sign-in, so they have a real user id from the first second and the same rules apply. Signing in later links an identity to that same user, which is how history is kept.
- A public recap is a separate, explicit share with its own random token and a server function that returns only the recap summary.
- Every migration ships with a test showing that a non-member can neither read nor write.

## Offline

- Reads come from the persisted query cache, so a trip opened once is available without signal.
- Writes are mutations with optimistic updates. Without signal they wait in a persisted queue and replay in order when the connection returns.
- Each mutation is safe to send twice (upsert by client-made id), because a replay after a half-finished request is normal.
- The screen shows a small "waiting to sync" mark on unsynced items. Nothing blocks on the network.

## Storage on the device

One synchronous `localStorage` holds both the sign-in session and the persisted query cache: the browser's own on the web, and the SQLite-backed one from `expo-sqlite` on phones (`src/data/storage.ts` and `storage.native.ts`). The query cache is kept for seven days; bump `buster` in `src/data/queryClient.ts` when a cached data shape changes.

## Sessions

`ensureSession()` in `src/data/session.ts` returns the current session or signs in as an anonymous guest, sharing one request between concurrent callers so a guest is never created twice. `SessionGate` shows the app only once the session exists and the profile has loaded. Signing out drops back to a fresh guest.

## Native-only capabilities

Each lives behind an adapter in `src/platform/` with a web fallback and a fake for tests:

| Capability                  | Native                           | Web fallback                         |
| --------------------------- | -------------------------------- | ------------------------------------ |
| Location at logging time    | Device location, foreground only | Browser geolocation                  |
| Place name from coordinates | Device geocoder                  | Left empty; coordinates still stored |
| Google and Apple sign-in    | Native sign-in                   | Supabase web redirect                |
| Purchases                   | RevenueCat                       | "Buy in the mobile app" notice       |

## Environments

| Environment | Backend                              | Used for                                         |
| ----------- | ------------------------------------ | ------------------------------------------------ |
| Local       | Supabase local stack                 | All agent development and CI                     |
| Preview     | Hosted Supabase "staging" project    | Vercel preview per pull request, milestone demos |
| Production  | Hosted Supabase "production" project | Release                                          |

Agents work against local only. The human owner creates the hosted projects and holds their keys.

## Pinned versions

Set by T-001. Expo packages are always added with `npx expo install` (run inside `apps/app`) so their versions match the SDK; do not bump them by hand.

| Tool         | Version                                               |
| ------------ | ----------------------------------------------------- |
| Node         | 22 or later                                           |
| pnpm         | 10.28.0 (`packageManager` in the root `package.json`) |
| TypeScript   | 6.0                                                   |
| Expo SDK     | 58 (`expo` ~58.1.0)                                   |
| React Native | 0.88.1                                                |
| React        | 19.3.0                                                |
| Expo Router  | ~58.0.33                                              |
| Vitest       | 5.1                                                   |

Expo changes its APIs between SDK releases, so check the versioned Expo docs (see `apps/app/AGENTS.md`) before using an Expo API from memory.
