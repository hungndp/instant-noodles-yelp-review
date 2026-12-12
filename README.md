# Instant Noodles Yelp Review

[![make.fun competition](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/hungndp/instant-noodles-yelp-review/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/hungndp/instant-noodles-yelp-review/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) competition
"Your Instant Noodles' One-Line Yelp Review of Your Life Choices".

`main.ts` writes one line — a Yelp-style review of the person who
keeps boiling it at 2am, told from inside the packet — to `entry.txt`
in `$MAKEFUN_OUTPUT_DIR` (default `/output`). The pack rates the
establishment two stars and would not return: boiled in the rice
cooker at 2:07 so Mia would not hear the kettle, then upstaged over
the sink by a text to the ex. The line is 160 characters, inside the
199-character gate.

## Run

```sh
node main.ts
# or, to a directory of your choice:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program checks the text against the competition gate (UTF-8,
1–199 characters, not only white space) before writing, then reads
the file back and verifies it matches exactly.

## License

MIT — see [LICENSE](LICENSE).
