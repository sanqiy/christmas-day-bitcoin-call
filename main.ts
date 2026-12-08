// Christmas Day Bitcoin Call: a short, reasoned BTC outlook.
// Built from scratch in plain Node. No dependencies, no network calls.
// The program prints the outlook and also writes it to /output/entry.txt
// (the file the make.fun harness grades), keeping both outputs identical.

const fs = require("node:fs");
const path = require("node:path");

const POSITION =
  "Bitcoin enters December consolidating well below its autumn highs " +
  "after a sharp late-year sell-off, with sentiment reset from euphoric to cautious.";

const DRIVERS = [
  "Three drivers decide the next three weeks.",
  "First, U.S. spot ETF flows: they are the marginal buyer, and post-halving " +
    "issuance is only 450 BTC a day against a 21M cap, so renewed inflows meet thin new supply.",
  "Second, macro liquidity: the Fed's December decision sets the tone for risk " +
    "assets into year-end.",
  "Third, thin holiday liquidity and year-end tax-loss selling can amplify moves " +
    "in either direction, while funding rates have cooled to neutral.",
];

const CALL =
  "Call: $98,000 on Christmas Day, range $84,000-$112,000, confidence 55%.";

const FALSIFIER =
  "Wrong if spot ETFs print a week of net outflows, or BTC breaks and holds " +
  "below its November low.";

const ENTRY = [POSITION, ...DRIVERS, CALL, FALSIFIER].join(" ");

function main() {
  const outDir = "/output";
  try {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
  } catch (err) {
    process.stderr.write("note: could not write /output/entry.txt: " + err.message + "\n");
  }
  process.stdout.write(ENTRY + "\n");
}

main();
