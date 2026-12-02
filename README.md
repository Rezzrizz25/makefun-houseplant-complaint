# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Rezzrizz25/makefun-houseplant-complaint/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Rezzrizz25/makefun-houseplant-complaint/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) on make.fun — the single text a houseplant sends its owner after a week of neglect: "Seven days, no water, and you still introduced me as 'low-maintenance' to your date."

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–140 chars, non-blank, single line, at most 20 words), writes the line with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `BUILD-STATUS.md` — build and verification record.
- `prompt.txt` — the exact prompt this entry was built from.
