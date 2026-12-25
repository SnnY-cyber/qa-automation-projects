// Writes the results as a table for the GitHub Actions run page.
import { readFileSync } from 'node:fs';

const count = { pass: 0, bug: 0, fail: 0 };
const rows = readFileSync('results/tests.jsonl', 'utf8').trim().split('\n').map((line) => {
  const { screen, title, passed } = JSON.parse(line);
  const [, check, bug] = title.match(/^(.*?)(?: \[known bug: (.*)\])?$/);
  count[!passed ? 'fail' : bug ? 'bug' : 'pass']++;
  return `| ${screen} | ${check} | ${!passed ? '**failed**' : bug ? `known bug: ${bug}` : 'pass'} |`;
});
console.log(`## ${count.pass} passed, ${count.bug} known bugs, ${count.fail} failed\n\n| Screen | Check | Result |\n|---|---|---|\n${rows.join('\n')}`);
