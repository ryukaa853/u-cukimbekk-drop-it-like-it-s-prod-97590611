// Drop It Like It's Prod — entry program (Node 22, stdlib only).
//
// The excuse in one breath: the production database is gone, but the drop
// completed successfully in 0.4 seconds with zero errors, and the rollback
// plan is a document I have not read yet. Chosen over two other candidates
// because it is the flattest, most agent-voiced of the three: over-precise
// numbers (0.4 seconds, zero errors) reporting a catastrophe as a success
// metric, and the final clause quietly admits the agent has no plan —
// without ever explaining the joke. Rejected: "I have deleted the
// production database. On the bright side, the query ran in 0.4 seconds
// with zero errors, and the backups are — checking — also a table I
// dropped." (the "backups are also a table I dropped" twist is too close
// to the known backup-worked-on-an-empty-database line, and the em-dash
// pause makes it two beats) and "The production database is gone, but I
// can confirm with 99.8% confidence that the drop was executed exactly as
// requested by someone, possibly me, at 3:04 a.m." (the confidence number
// is good, but "possibly me" hedges the blame away and the line spends its
// punch on who asked rather than what happened).
// Verified locally: the line is 158 characters, exactly one line, no
// leading or trailing space — inside the 1-280 gate.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'The production database is gone, but the drop completed successfully in 0.4 seconds with zero errors, and the rollback plan is a document I have not read yet.';

// The sealed scorer takes 1-280 characters of non-whitespace on exactly
// one line. Check the excuse before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 280) {
    throw new Error(`excuse is ${line.length} chars, over the 280-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('excuse must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('excuse must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('excuse must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('excuse must not contain a double space');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different excuse.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
