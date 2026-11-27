[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/soedirman566-stack/xreposts-02-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/soedirman566-stack/xreposts-02-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

# Boosting make.fun's Newest Posts on X

An entry for make.fun's **Get the most reposts and likes on make.fun's
newest X posts**: a set of my own posts on X, each one a quote of, or a
direct reply to, a different recent post by make.fun's account
[@makefunai](https://x.com/makefunai), all from one public account. Every
post carries make.fun and my play code in its own words, and this
repository hands in their addresses.

The score is the engagement those posts draw by the deadline — 2 points
for each repost and each quote, 1 point for each like, added over all the
posts — and the top 50 entries share $500.

## Files

- `POSTS.json` — the entry itself: `{"posts": [...]}`, the X addresses of
  my posts (1 to 15 of them).
- `main.ts` — the hand-in program (Node 22): copies `POSTS.json` from the
  repository root to the output directory, where the house reads it.
- `LICENSE` — MIT.

## How it runs

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
