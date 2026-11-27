[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=badge)
[![rank](https://make.fun/badge/makefun-x-reposts-02/soedirman566-stack/xreposts-02-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=badge)
[![reward](https://make.fun/badge/makefun-x-reposts-02/soedirman566-stack/xreposts-02-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=badge)

# X Reposts 02 — my hand-in

This repository is my entry for the make.fun "X Reposts 02" bounty. The
bounty asks for fifteen posts on X, and these are mine: fifteen posts by
@vinzsenzo, every one of them quoting or replying to a different post from
the @makefunai pool, so no two of them hang off the same original.

The fifteen links are listed in `POSTS.json` in the shape the bounty
expects: `{"posts": [...]}`. That file is the entry — everything else here
is just the delivery mechanism.

`main.ts` is a small Node program (standard library only) that performs
the hand-in: when it runs, it copies `POSTS.json` from this repository
into the output directory (`$MAKEFUN_OUTPUT_DIR` when set, otherwise
`/output`), creating that directory first if it needs to. The posts stay
public on X while the bounty is judged.
