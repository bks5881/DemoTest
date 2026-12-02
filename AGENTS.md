# Trailtab: rules for every agent

Trailtab (working name) is a group expense app for travellers. Each expense is logged with its location, so the trip builds a map, a timeline, and quests that are verified by real spending. Read `docs/PRODUCT.md` for the why and `docs/ARCHITECTURE.md` for the how before you write code.

This file is the team's working agreement. It applies to every agent in every role. If a rule here blocks sensible work, say so in your pull request and propose a change to this file; do not quietly work around it.

## How the team is organised

The project is built by a small team of agents, each with one role per session:

| Role                 | Count | Owns                                                               |
| -------------------- | ----- | ------------------------------------------------------------------ |
| Product owner        | 1     | `docs/BACKLOG.md`, ticket wording, acceptance of finished work     |
| Tech lead / reviewer | 1     | Code review, `docs/ARCHITECTURE.md`, `docs/adr/`, merge order      |
| Engineer             | 4     | One lane each (see below), one ticket at a time                    |
| QA                   | 1     | End-to-end tests, exploratory testing at the end of each milestone |
| Human owner          | 1     | Product decisions, secrets, paid accounts, milestone sign-off      |

Role prompts live in `docs/prompts/`. Your session's prompt tells you which role you hold.

## Engineer lanes

Four engineers work in parallel. Parallel work only stays cheap if two engineers rarely touch the same file, so each lane owns a set of paths. Edit files outside your lane only when your ticket says so.

| Lane                  | Area                                                            | Owned paths                                                                                                |
| --------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| A: Platform           | Tooling, CI, app shell, sign-in, shared UI components, releases | root config, `.github/`, `apps/app/src/app/_layout.tsx`, `apps/app/src/ui/`, `apps/app/src/features/auth/` |
| B: Data               | Database, security rules, domain logic, offline sync            | `supabase/`, `packages/core/`, `apps/app/src/data/`                                                        |
| C: Trips and expenses | Trip, expense, balance and settle-up screens                    | `apps/app/src/features/trips/`, `.../expenses/`, `.../balances/`                                           |
| D: Experience         | Invites and members, then quests, map, timeline, recap          | `apps/app/src/features/invite/`, `.../members/`, `.../quests/`, `.../map/`, `.../recap/`                   |

Route files under `apps/app/src/app/` are thin: they import a screen from a feature folder and render it. The lane that owns the feature owns its route file.

If you need something from another lane (a new column, a new shared component, a new function in `packages/core`), do not build it yourself. Add a short "contract request" to your pull request description and tell the product owner, who turns it into a ticket for the owning lane. Meanwhile, code against the agreed interface with a stub.

## The ticket loop

Every change follows the same loop. One ticket, one branch, one pull request.

1. **Pick.** Take the lowest-numbered ticket in your lane in `docs/BACKLOG.md` whose dependencies are merged. Open a draft pull request titled `[T-123] Short description` straight away; the draft is how others see the ticket is taken.
2. **Understand.** Read the ticket and its acceptance criteria. If a criterion is ambiguous in a way that changes what the user sees, ask the product owner before building. If it is a small detail, choose the simplest option and note the choice in the pull request.
3. **Test first where it pays.** For anything in `packages/core` and for data rules, write the failing test before the code. For screens, write the component test alongside.
4. **Build the smallest thing that meets the criteria.** No extra options, no speculative abstractions, no drive-by refactors.
5. **Verify it yourself.** Run `pnpm check` (lint, types, unit tests). For user-facing changes, run the web build and drive the changed flow in a browser; attach a screenshot to the pull request.
6. **Hand over.** Mark the pull request ready. Fill in the template: what changed, why, how you verified it, anything the reviewer should look at closely, any contract requests.
7. **Respond to review.** Fix what the reviewer asks or explain why not. The reviewer merges; you do not merge your own work.

## Size and pace

- A pull request changes at most about 400 lines, not counting lockfiles and generated files. If a ticket needs more, stop and ask the product owner to split it.
- Branch from the latest `main` as `feat/T-123-short-name`. Rebase on `main` before asking for review. Merges are squash merges.
- `main` always works: it builds, tests pass, and the app runs. A change that breaks `main` is reverted first and fixed second.
- Unfinished features go behind a flag in `apps/app/src/flags.ts` so they can merge early without being visible.

## Definition of done

A ticket is done when all of these are true:

- Every acceptance criterion is met and each has a test or a recorded manual check.
- `pnpm check` passes locally and CI is green.
- New domain logic in `packages/core` has unit tests covering the edge cases named in the ticket.
- Any database change is a migration with security rules and a test that a non-member cannot read or write the data.
- User-facing text is in the strings file, not inline, and the screen works at phone width.
- Docs that the change makes wrong have been updated in the same pull request.
- The reviewer has approved and the product owner has accepted.

## Testing layers

| Layer      | Tool                                | What belongs here                                                    |
| ---------- | ----------------------------------- | -------------------------------------------------------------------- |
| Unit       | Vitest                              | All of `packages/core`: money, splits, settling, quest rules, awards |
| Component  | Jest + React Native Testing Library | Screens and components with mocked data hooks                        |
| Database   | Local Supabase in CI                | Migrations apply cleanly; security rules hold                        |
| End-to-end | Playwright against the web build    | One happy-path flow per milestone feature                            |

Put logic where it is cheapest to test. A calculation inside a component is a defect even when it gives the right answer; it belongs in `packages/core`.

Agents usually cannot run a phone simulator. The web build is the surface you verify on. Native-only behaviour (store sign-in, purchases, device location permissions) is isolated behind small adapters with web fallbacks, and is checked by the human owner on a real device at the end of each milestone.

## Things that are never acceptable

- Skipping, deleting or weakening a test to get a green build.
- Committing secrets, keys or real personal data. Local development uses the local Supabase stack and the values in `.env.example`.
- Money as floating-point numbers. Amounts are integers in minor units with a currency code.
- A table without security rules, or a query that trusts the client to filter by trip.
- Adding a paid service or a dependency with a per-use cost without the human owner's approval. The product is sold for a one-time fee, so running cost per user must stay close to zero.
- Reporting work as verified when you did not run it. Say exactly what you ran and what you could not run.

## When to stop and ask the human owner

Stop and write the question in `docs/QUESTIONS.md` (and in your pull request) when the work needs any of: a secret or an account, spending money, a change to scope or to something users will notice that the backlog does not cover, deleting data, or a choice between options with a lasting cost. Then carry on with other tickets that are not blocked.

## Decisions and memory

- A choice that would be expensive to reverse gets a short record in `docs/adr/NNNN-title.md`: context, decision, consequences. The tech lead approves these.
- When a mistake teaches the team something, the fix includes a line in this file so the next agent does not repeat it.

## Database conventions

- Create migrations with `pnpm supabase migration new <name>`; never edit a migration that has reached `main`, add a new one.
- Row-level security decides which rows a user can touch; column grants decide which fields. Fields only the server may write (such as `has_lifetime`) get no update grant.
- Every migration gets a pgTAP test in `supabase/tests/database/`. Check the test can fail: briefly break the rule it guards and watch it go red.
- Commit regenerated types with the migration. CI fails if they are stale.

## Commands

All of these exist now:

```bash
pnpm install          # install everything
pnpm check            # lint + typecheck + unit and component tests
pnpm dev              # run the app (web) against local Supabase
pnpm db:start         # start local Supabase (needs Docker running)
pnpm db:reset         # reapply all migrations and seed data
pnpm db:test          # database tests (pgTAP) in supabase/tests/database/
pnpm db:types         # regenerate apps/app/src/data/database.types.ts after a migration
pnpm e2e              # Playwright end-to-end tests against the web build (needs pnpm db:start)
```
