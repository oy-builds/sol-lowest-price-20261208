[![make.fun · u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/oy-builds/sol-lowest-price-20261208/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/oy-builds/sol-lowest-price-20261208/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

# SOL Lowest Price — Next 24 Hours

A make.fun program entry for the bounty **"Prediction: Solana's Lowest Price in the Next 24 Hours"**.

`main.ts` (Node 22) writes one line to `/output/entry.txt`: a single predicted lowest SOL price in USD for the next 24 hours, plus a short reason tied to current market levels.

The call is grounded in the live market on 8 Dec 2026: SOL trading near $59.84, down about 2% in 24 hours and roughly 17% over the past 7 days, with today's intraday low at $58.68 and the 6 Dec low at $56.49. The entry predicts a flush toward that recent flush zone as the slide continues.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network access — the output is fully deterministic.
