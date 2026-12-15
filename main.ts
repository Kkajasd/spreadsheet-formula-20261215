// One Spreadsheet Formula That Saves an Hour — make.fun entry.
// Writes the formula guide (<=1000 chars) to /output/entry.txt.
// Node stdlib only; absolute output path, never cwd-relative.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Reconcile two payment lists in one cell (Google Sheets)",
  "Paste in G2. Ledger IDs/amounts in A2:B, bank IDs/amounts in D2:E:",
  '=IFNA(LET(ids,SORT(UNIQUE(VSTACK(A2:A,D2:D))),FILTER(ids,ids<>"",MAP(ids,LAMBDA(id,ROUND(SUMIF(A2:A,id,B2:B),2)<>ROUND(SUMIF(D2:D,id,E2:E),2))))),"✓ All matched")',
  "Example (Ledger A:B | Bank D:E -> spills in G):",
  "INV-1 120 | INV-1 120 -> INV-3",
  "INV-2 80  | INV-2 100 -> INV-4",
  "INV-2 20  | INV-4 75",
  "INV-3 50  |",
  "INV-2's split 80+20=100 matches; only missing/differing IDs spill — no helper columns, no VLOOKUP dragged down thousands of rows.",
  "Use when: month-end, matching invoices to bank deposits (or stock counts to system counts) across thousands of rows; headers in row 1.",
  'Checklist: □ Amounts are numbers, not "120" text — SUMIF ignores text. □ IDs match exactly: trim spaces, keep leading zeros consistent. □ Duplicate IDs sum on purpose (splits). □ #REF! = cells below G2 not empty; clear them. □ Refunds carry the same sign on both sides.',
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);
