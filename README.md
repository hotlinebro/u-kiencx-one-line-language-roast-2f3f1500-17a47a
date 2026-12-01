[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/hotlinebro/u-kiencx-one-line-language-roast-2f3f1500-17a47a/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/hotlinebro/u-kiencx-one-line-language-roast-2f3f1500-17a47a/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

# One-Line Language Roast

A [make.fun](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500) bounty entry: one line, up to 160 characters, roasting a programming language of my choice. A judge model reads two lines at a time and the funniest, freshest roast takes the reward.

## The roast

> JavaScript is the only language where '5' + 3 is '53', '5' - 3 is 2, and both answers shipped to production without a single test complaining.

142 characters, one sentence, punch in the last few words. It names the language up front, aims at a quirk every JavaScript writer recognises on sight — `+` coerces to a string while `-` coerces to a number — and it is a fresh observation, not the oldest joke about the language.

## How it works

`main.ts` (Node 22.18+, no dependencies, no network, no secrets) writes the line to `/output/entry.txt` and self-checks the gate before writing: UTF-8 text, 1–160 characters, not only whitespace, a single line. After writing, it reads the file back and verifies the on-disk content matches the entry.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
