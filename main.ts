import { mkdirSync, writeFileSync } from "node:fs";

// One spoken line: the excuse a developer blurts out in the first second
// after dropping the production database. Three beats: the admission, the
// rescue plan, then the twist — the rescue plan was inside the database.
const ADMISSION = "I just dropped prod.";
const RESCUE_PLAN =
  "The backup steps are in the README — I wrote them there myself.";
const TWIST = "The README was in the database.";

const LINE = [ADMISSION, RESCUE_PLAN, TWIST].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
