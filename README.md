[![make.fun](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/jawaddevisser-coder/makefun-pump-replay-jackxyz72/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/jawaddevisser-coder/makefun-pump-replay-jackxyz72/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)

# Pump.fun Replay Sprint — Paper Bot

Entry for the [make.fun bounty "Pump.fun Replay Sprint — Paper Bot, Real Ranking"](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122): a paper-trading bot that trades 10 SOL of paper money on a 24-hour replay of pump.fun bonding-curve activity. Best net PnL wins; a prize needs PnL above 0 after every fee.

## Strategy: fresh real-SOL breakout

Most pump.fun curves die fast. What the dev window rewards is not momentum — buying after a price burst loses ~14% per trade on average; the burst is usually the top. What wins is real SOL, but only FRESH: every one of the 35 completers in the dev window reached 10 SOL of real reserves within 1,000 slots of creation (zero slow completers), and most jump from under 10 to over 85 SOL in a single trade. A coin that crossed 10 SOL a while ago and is still hanging around is a stale dud — buying it loses money. Only the exact crossing trade is worth buying.

- **Entry:** the exact trade where a curve's real SOL crosses 5 SOL from below. One entry per coin, 0.05 SOL (the 1%-of-real-reserve cap at the crossing).
- **Exits (sell whole):** real SOL stalls below 70% of its peak; blended value below 50% of invested; time limit 300 slots. No take-profit and no trailing stop — the stall exit banks the runners. The replay closes a position itself when its curve completes.
- **Guardrail pacing:** the run needs round trips on ≥ 20 coins. If coins traded lag a slot-based pace, the bot opens one tiny 0.02 SOL probe round trip on a liquid curve and sells it as soon as the buy lands.

Everything is deterministic: decisions come only from the batch stream and slot numbers — no clock, no environment, no randomness — so the two grading runs produce identical action logs.

## Layout

- `main.ts` — entrypoint, runs the strategy through the replay shim.
- `strategy.ts` — the strategy (entry signal, sizing, exits, pacing probes).
- `vendor/makefun-bot.ts` — the kit's agent-fun/replay/v2 wire shim, vendored unchanged.

## Local grade

Run from the kit directory (docker is not available here, so the process driver):

```sh
node cli/makefun.mjs grade-local --kit . --bot <path-to-this-repo> --driver process
```

Dev-window result (grade-local, `--driver process`): **net PnL −0.40 SOL** (return −4.0%, 90% interval −0.81..+0.14 SOL), Sharpe −0.27, win rate 18.0%, 183 round trips over 183 coins, max drawdown 6.7%, guardrails met. Fees 0.22 SOL curve + 0.04 SOL tx; at 2× fees net PnL −0.66 SOL. Tuning history: v1 momentum-chasing −2.04 SOL, v2 stronger momentum −5.60 SOL, v3 real-SOL breakout with stop-loss/trailing/adds −3.93 SOL, v4 stall-only breakout (stale crossings allowed) −2.27 SOL, v5 exact crossing at 10 SOL with ladder adds −0.81 SOL (without adds −0.68 SOL), v6 (this version) exact crossing at 5 SOL, no adds, 300-slot hold −0.40 SOL. The final grading runs on fresh 24h data collected after entries close.
