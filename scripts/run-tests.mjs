import { execSync } from 'node:child_process';
for (const cmd of [
  'npm run data:validate',
  'npm run comparison:audit',
  'npm run calculator:test',
  'npm run evidence:audit',
  'npm run audit:affiliate',
  'npm run content:audit',
  'npm run audit:duplicates',
  'npm run audit:intent',
  'npm run audit:seo',
  'npm run audit:links',
  'npm run audit:accessibility',
]) {
  execSync(cmd, { stdio: 'inherit' });
}
console.log('\nALL AUTOMATED SUITES PASSED.');
