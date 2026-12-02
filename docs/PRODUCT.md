# Product brief

Trailtab is a working name. Change it freely before launch.

## One-line pitch

Split trip costs without the hassle, and watch the trip turn into a map and a game: every expense is a pin, and every pin can score.

## Who it is for

Backpackers and long-trip travellers: people on the road for weeks, in several countries and currencies, with companions who come and go. They watch their budget, they meet new people in hostels, and many already use a trip-journal app.

Weekend groups can use it too, but when a choice has to be made, it is made for the long-trip traveller.

## The problem

- Existing split apps treat a trip as a list of debts. Logging is a chore and nothing comes of it except a number.
- The best-known one limits free users to a few expenses a day and sells a subscription.
- Travellers on long trips juggle currencies, weak signal and changing groups, which those apps handle poorly.

## What makes it different

1. **Join by link.** Open a link, type a name, and you are in the trip. An account can come later.
2. **The expense is the proof.** An expense logged with a place shows the group was really there. That drives the map, the timeline and the quests with no extra effort from the user.
3. **Quests.** Small challenges ("eat for under 5 in local currency at a market", "three countries in one week") that complete automatically when a matching expense is logged. Points go on a trip leaderboard.
4. **Works offline.** Log now, sync when there is signal.
5. **Pay once.** No subscription.

## Business model

- Joining someone else's trip is always free.
- A person's first trip as organiser is free, so they can try everything.
- Creating further trips needs a one-time lifetime purchase, around 10 to 15 euros.
- Later, optional: quests sponsored by venues and tourism boards. Not in the first release.

Because income is one-time, running cost per user must stay near zero. Features with a per-use cost (AI receipt scanning, bank feeds) are out of the first release.

## Scope of the first release

In:

- Sign-in with Google, Apple or an email link; guest access from an invite link, with the guest able to keep their history when they sign in later.
- Trips, members, placeholder members who can be claimed later.
- Expenses with payer, split, category, currency, time and optional place.
- Balances and a settle-up plan with the fewest payments.
- Several currencies with the rate stored on each expense.
- Offline logging with later sync.
- Quests, points and a trip leaderboard.
- Map of expenses with a route line, and a day-by-day timeline.
- Trip recap with awards, shareable by link.
- One-time purchase.

Out, on purpose:

- Background location tracking (the route comes from expenses).
- Receipt scanning, bank or card imports, in-app payments between members.
- Sponsored quests, printed books, price comparisons across travellers.
- Chat, photos, itinerary planning.

## How we will know it works

The riskiest belief is that a group will log expenses willingly because quests make it fun. After milestone 3 the build goes to one real travelling group before anything else is built. See the validation gate in `docs/BACKLOG.md`.

Signals we want from that test:

- Members log expenses the same day without being reminded.
- At least half the group completes a quest on purpose.
- Someone asks to use it for their next trip.

If none of these show up, the plan is revisited before more is built.

## Principles for product decisions

- Logging an expense takes about five seconds: amount, who paid, done. Everything else fills in by default.
- Reward logging, settling and exploring. Never reward spending more.
- A guest must be able to do everything a member needs during a trip without creating an account.
- Spending is private. Nothing is public unless a member chooses to share it.
