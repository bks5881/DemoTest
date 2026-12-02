# Running the software factory

These prompts start agents in each role. Every agent also reads `AGENTS.md` at the repository root, which holds the rules common to all roles. The prompts are short on purpose: the detail lives in the repository documents so it stays in one place.

## The roles

| File               | Role                                                       | How many | When it runs                                           |
| ------------------ | ---------------------------------------------------------- | -------- | ------------------------------------------------------ |
| `orchestrator.md`  | Runs a milestone: starts the others and keeps work flowing | 1        | Once per milestone, if your tool can start sub-agents  |
| `product-owner.md` | Expands tickets, answers questions, accepts work           | 1        | Start and end of each milestone, and on request        |
| `tech-lead.md`     | Reviews and merges pull requests                           | 1        | Whenever pull requests are waiting                     |
| `engineer.md`      | Builds one ticket at a time in one lane                    | 4        | Throughout the build step                              |
| `qa.md`            | End-to-end tests and exploratory testing                   | 1        | Harness in milestone 0, then the end of each milestone |

## Two ways to run it

**With an orchestrator.** If your tool lets one agent start others (for example, sub-agents each in their own working copy), start one session with `orchestrator.md` and name the milestone. It starts the other roles from the prompts here.

**By hand.** If each agent is a separate task you start yourself:

1. Start a product owner session and ask it to plan the milestone.
2. Start four engineer sessions, one per lane, filling in the lane letter in `engineer.md`.
3. Start a tech lead session when pull requests are open; restart it as more arrive.
4. Start a QA session when the build wave is finished.
5. Ask the product owner to write the demo, then follow the demo script yourself and sign off.

## Order for the very first run

Milestone 0 is not parallel. Start a single engineer in lane A on ticket T-001 and wait until it is merged. Only then start the others. Four agents setting up an empty repository at once will each invent a different layout.

## What you do as the human owner

- Answer what lands in `docs/QUESTIONS.md`.
- Provide accounts and secrets when the backlog asks for them (listed at the bottom of `docs/BACKLOG.md`).
- Follow each milestone's demo script and say yes or no.
- Run the validation week after milestone 3 before letting the team continue.
