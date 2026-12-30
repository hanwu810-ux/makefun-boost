# Boosting make.fun's newest posts on X

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/hanwu810-ux/makefun-boost/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/hanwu810-ux/makefun-boost/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

Entry for the [make.fun](https://make.fun) bounty "Boost make.fun's newest posts on X".
`POSTS.json` lists the four quote posts; `main.ts` reads and validates the list.

Run: `node main.ts`

## How it works

Each post in `POSTS.json` quotes a different one of make.fun's newest
posts on X from the same public account, and each quoted make.fun post
is liked from that account. `main.ts` checks that the list holds 1-4
unique, well-formed X post URLs and prints them, so the entry can be
verified locally before it is submitted. Scoring follows the bounty
rules: reposts and quotes count double, likes count single, and only
engagement gained after entry is counted.
