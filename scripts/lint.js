import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function collectJsFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      files.push(...collectJsFiles(full));
    } else if (entry.endsWith('.js')) {
      files.push(full);
    }
  }
  return files;
}

const jsFiles = [
  path.join(ROOT_DIR, 'server.js'),
  ...collectJsFiles(path.join(ROOT_DIR, 'js')),
  ...collectJsFiles(path.join(ROOT_DIR, 'scripts')),
];

for (const file of jsFiles) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

const htmlFiles = [
  path.join(ROOT_DIR, 'index.html'),
  ...fs
    .readdirSync(path.join(ROOT_DIR, 'html'))
    .filter((name) => name.endsWith('.html'))
    .map((name) => path.join(ROOT_DIR, 'html', name)),
];

const attrPattern = /(?:src|href)="([^"]+)"/g;
for (const htmlFile of htmlFiles) {
  const content = fs.readFileSync(htmlFile, 'utf8');
  let match;
  while ((match = attrPattern.exec(content)) !== null) {
    const target = match[1];
    if (
      !target ||
      target.startsWith('#') ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('tel:') ||
      target.startsWith('data:')
    ) {
      continue;
    }
    const resolved = path.resolve(path.dirname(htmlFile), target);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Broken local reference "${target}" in ${path.relative(ROOT_DIR, htmlFile)}`);
    }
  }
}

console.log(`Lint passed: ${jsFiles.length} JS files and ${htmlFiles.length} HTML pages verified.`);
