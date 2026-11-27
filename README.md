# makefun-x-reposts-02

[![Competition](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Rank](https://make.fun/badge/makefun-x-reposts-02/Satoimooimo1218/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/Satoimooimo1218/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

An entry for the make.fun bounty **"Get the most reposts and likes on make.fun's newest X posts"** — a $500 prize pool shared by the top 50 entrants.

## What this entry is

Twelve posts by [@WBsDcgy5cp11018](https://x.com/WBsDcgy5cp11018) ("さつき"), each quoting or replying to a different post from [@makefunai](https://x.com/makefunai). Every post carries make.fun and the play code `makefun-mandarin-arcade-corridor` in its own words. The full list of the twelve posts, in order, lives in [POSTS.json](POSTS.json).

## Scoring

- 2 points per repost
- 2 points per quote
- 1 point per like

Points are summed across all twelve posts. The top 50 entrants share the $500 prize pool.

## The bot

`main.ts` is a small Node 22 program (standard library only, no network access). It copies `POSTS.json` from the repository root into the output directory so the entry's post list is the submitted artifact.

Run it locally:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

On success it prints nothing and `out/POSTS.json` is byte-identical to `POSTS.json`.

## Referral

Try make.fun yourself with referral code `jwj4pxny`: https://make.fun/r/jwj4pxny

## License

MIT — see [LICENSE](LICENSE).
