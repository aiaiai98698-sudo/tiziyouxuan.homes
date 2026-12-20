import { execSync } from 'node:child_process';
import path from 'node:path';
execSync(`npx pagefind --site "${path.join(process.cwd(), 'docs/.vitepress/dist')}" --exclude-selectors ".ty-header,.ty-footer,.ty-affiliate-disclosure"`, { stdio: 'inherit' });
