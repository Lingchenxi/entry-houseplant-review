// Your houseplant writes your performance review, first entry.
// Sixteen candidates in corporate review voice.
// The comedy is a plant fluent in HR language.
// Exceeds expectations must sit beside the failure.
// Apologizing is the owner's core competency.
// Watering runs on guilt, not on a schedule.
// Three dry weeks is the specific evidence.
// A watering can makes the guilt visible.
// Needs improvement is the formal rating phrase.
// The plant is fair, which makes it funnier.
// No promotion to a bigger pot was mentioned.
// Sunlight rotation counts as leadership theatre.
// One sentence, one review, one verdict delivered.
// Management by remorse is the closing sting.
// Revision two: guilt watering can kept as punchline.
// Final check: review voice holds from start to finish.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Performance review: exceeds expectations at apologizing to a plant he forgot for three weeks; needs improvement - his watering schedule is just guilt with a watering can.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
