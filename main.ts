// Final round rewrite for the houseplant performance review.
// Round two landed mid-field, so the angle changes completely.
// Sixteen candidates were written in appraisal vocabulary.
// A performance improvement plan is the sharpest corporate tool.
// Third drought gives the neglect a countable history here.
// The succulent promotion adds a rival with a better record.
// Corner placement makes the humiliation spatial and visible.
// Plant voice stays dry, wounded and professionally precise.
// Specific scene plus reversal: reviewed plant, promoted rival.
// Runner-up guilt watering lost on the PIP framing strength.
// Revision pass alpha: drought count kept at exactly three.
// Revision pass beta: succulent promotion locked firmly in.
// Author note one: final line chosen for the final round.
// Author note two: length rechecked under the cap twice.
// Edit alpha this session: PIP opening confirmed, rival kept.
// Edit beta this session: final line checked and ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Performance review: placed on a PIP after the third drought; the succulent in the corner has been promoted above me.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
