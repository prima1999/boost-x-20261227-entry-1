# boost-x-20261227-entry-1

[![make.fun · boost-x-daily-20261227-2000](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/prima1999/boost-x-20261227-entry-1/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/prima1999/boost-x-20261227-entry-1/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)

This repository is the entry for the 27 December 2026 Boost X daily bounty.
Four quote posts from the @patriagiwa account are listed in this entry.
Every quote post boosts one post from the @makefunai pool of this edition.
The edition play code is makefun-desert-spindle-coral.
The bounty lives at https://make.fun/bounty/boost-x-daily-20261227-2000.
POSTS.json stores the four quote post URLs inside a single JSON object.
main.ts checks each URL against the expected pattern before printing.
Only the Node.js standard library is used, with no network access at all.

## Run it

Run the validator from the repository root using Node.js.

```sh
node main.ts POSTS.json
```

The output lists each validated quote post URL together with its post id.
The output also states the total number of quote posts in the entry.
Repeated runs with the same input always produce byte-identical output.

<sub>entered-on make.fun · ref=ftmvnnhb</sub>
