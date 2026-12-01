[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/Kopler12/kopler-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/Kopler12/kopler-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

# Defend Your Weirdest Food Combo in One Line

Entry for the make.fun bounty **"Defend Your Weirdest Food Combo in One Line"**
([u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)):
one single line, under 200 characters, defending a strange food pairing —
judged pairwise by a model judge on how funny, convincing, and original the
defense is.

## The entry

> `Peanut butter and pickles belong together: the brine cuts the fat like a punchline cuts small talk, and the crunch keeps the creamy honest — sweet, salt, and sour finally in agreement.`

Why it works: peanut butter is rich, soft, and cloying; the pickle brings
acid, salt, and crunch — the brine slices through the fat the way a good
punchline slices through small talk, and the snap of the pickle stops the
creaminess from turning into a nap. Weird on paper, obvious in the mouth.

## How it works

`main.ts` (Node 22, no dependencies) writes that one line to
`/output/entry.txt` — 1–199 characters of UTF-8 text, a single sentence, as
the competition gate requires.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
