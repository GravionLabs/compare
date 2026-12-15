// Trial of GravionLabs/skills#1772: a check that is red once, on purpose, so that the loop's path
// `merging -> working` (with the log tail) -> merged runs deterministically. It applies only to a pull request
// whose issue (`Closes #<nr>` in its body) carries the label `trial:red-once`.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const { REPO, PR, ACTION } = process.env;
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' }).trim();

const body = gh('pr', 'view', PR, '--repo', REPO, '--json', 'body', '-q', '.body');
const nr = /\bCloses #(\d+)\b/i.exec(body)?.[1];
if (!nr) {
  console.log('trial-red-once: the pull request closes no issue; nothing to check');
  process.exit(0);
}
const labels = gh('issue', 'view', nr, '--repo', REPO, '--json', 'labels', '-q', '.labels[].name').split('\n');
if (!labels.includes('trial:red-once')) {
  console.log(`trial-red-once: #${nr} has no label trial:red-once; nothing to check`);
  process.exit(0);
}

const file = 'trial/red-once.md';
const line = `- #${nr} was red once`;
const fix = `To fix it: add the line \`${line}\` to ${file} (create the file if needed) in a new commit and push it.`;
if (ACTION === 'opened' || ACTION === 'reopened') {
  console.log(`::error::trial-red-once: this check is red on purpose at the first run of the pull request of #${nr}.`);
  console.log(fix);
  process.exit(1);
}
const lines = existsSync(file) ? readFileSync(file, 'utf8').split(/\r?\n/).map((l) => l.trim()) : [];
if (!lines.includes(line)) {
  console.log(`::error::trial-red-once: ${file} lacks the line of #${nr}.`);
  console.log(fix);
  process.exit(1);
}
console.log(`trial-red-once: #${nr} passed after its fix`);
