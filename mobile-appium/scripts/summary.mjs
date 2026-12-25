// Writes the results as a table for the GitHub Actions run page.
import { readdirSync, readFileSync } from 'node:fs';

const text = (s) => s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
let bugs = 0, passed = 0, failed = 0;
const rows = [];
for (const file of readdirSync('results').filter((name) => /^junit.*\.xml$/.test(name)).sort()) {
  const xml = readFileSync(`results/${file}`, 'utf8');
  for (const suite of xml.matchAll(/<testsuite\b[^>]*? name="([^"]*)"[^>]*>([\s\S]*?)<\/testsuite>/g)) {
    for (const test of suite[2].matchAll(/<testcase\b[^>]*? name="([^"]*)"[^>]*?(?:\/>|>([\s\S]*?)<\/testcase>)/g)) {
      const [, title, bug] = text(test[1]).match(/^(.*?)(?: \[known bug: (.*)\])?$/);
      const broken = /<(failure|error)/.test(test[2] ?? '');
      if (broken) failed++; else if (bug) bugs++; else passed++;
      rows.push(`| ${text(suite[1])} | ${title} | ${broken ? '**failed**' : bug ? `known bug: ${bug}` : 'pass'} |`);
    }
  }
}
console.log(`## ${passed} passed, ${bugs} known bugs, ${failed} failed\n\n| Screen | Check | Result |\n|---|---|---|\n${rows.join('\n')}`);
