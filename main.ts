// Breakout-dip paper bot — entrypoint for the pump.fun replay sprint.
//
// Runs the strategy in strategy.ts through the vendored replay shim
// (vendor/makefun-bot.ts, the kit's agent-fun/replay/v2 wire). The grader runs
// this file as `node /bot/main.ts`; it takes no arguments and reads nothing
// outside the repository.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
