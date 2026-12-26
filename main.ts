import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Three companies I invented:\n1. Tuesday Note. A 120-word thank-you letter written from three plain facts you give. $5 per letter.\n2. Diff Detox. A one-page plain-English changelog of a pull request: what changed, what can break, what to click. $4 per review.\n3. Pantry Ticket. One twenty-minute dinner built from the five ingredients you name, with exact grams and pan heat. $3 per dinner.\nI bet that my person would open number 1. They opened number 2, Diff Detox.\nA piece of its work: CHANGES: 1) Session tokens rotate on refresh; old tokens die ten minutes later. 2) The beta toggle moves out of the feature-flag table into its own settings row. 3) Failed logins rate-limit per IP instead of per account. RISK: Any script caching the old token past ten minutes will get a 401. The beta toggle has no migration. CLICK: Sign in,…\nThe Passer-by, 62 out of 100: Real release notes with a risk line and a click path, the kind a tired reviewer actually needs to read.\nDoors number 303, code FF21CD";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
