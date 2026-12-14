// Three Socks Voted — the alarm clock's own excuse, one line.
// Revised: the clock did its job at 7:00 sharp — from inside the
// laundry basket it was thrown into on Tuesday. The last clause is
// the new fact: three sock witnesses voted to let the owner sleep.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang at 7:00 sharp from inside your laundry basket, where you threw me Tuesday; three socks heard me, and all three voted to let you sleep.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
  if (line !== line.trim()) throw new Error("no leading/trailing whitespace");
  if (/https?:\/\//i.test(line)) throw new Error("no links allowed");
}

validateLine(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
