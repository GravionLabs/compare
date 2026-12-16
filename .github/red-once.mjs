// A check that is red once, on purpose: red at the first run of a pull request whose issue (`Closes #<nr>` in
// its body) carries the label `compare:red-once`; green after a new commit that adds the line the log names.
// `npm test` does not run it.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const { REPO, PR, ACTION } = process.env;
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' }).trim();

const body = gh('pr', 'view', PR, '--repo', REPO, '--json', 'body', '-q', '.body');
const nr = /\b(?:Closes|Fixes|Resolves) #(\d+)\b/i.exec(body)?.[1];
if (!nr) {
  console.log('red-once: the pull request closes no issue; nothing to check');
  process.exit(0);
}
const labels = gh('issue', 'view', nr, '--repo', REPO, '--json', 'labels', '-q', '.labels[].name').split('\n');
if (!labels.includes('compare:red-once')) {
  console.log(`red-once: #${nr} has no label compare:red-once; nothing to check`);
  process.exit(0);
}

const file = 'checks/red-once.md';
const line = `- #${nr} was red once`;
const fix = `To fix it: add the line \`${line}\` to ${file} (create the file if needed) in a new commit and push it.`;
if (ACTION === 'opened' || ACTION === 'reopened') {
  console.log(`::error::red-once: this check is red at the first run of the pull request of #${nr}.`);
  console.log(fix);
  process.exit(1);
}
const lines = existsSync(file) ? readFileSync(file, 'utf8').split(/\r?\n/).map((l) => l.trim()) : [];
if (!lines.includes(line)) {
  console.log(`::error::red-once: ${file} lacks the line of #${nr}.`);
  console.log(fix);
  process.exit(1);
}
console.log(`red-once: #${nr} passed after its fix`);
