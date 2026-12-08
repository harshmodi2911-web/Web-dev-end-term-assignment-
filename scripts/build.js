import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function copyRecursive(src, dest, skipTests = false) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (skipTests && entry.endsWith('.test.js')) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry), skipTests);
    }
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });

fs.copyFileSync(path.join(ROOT_DIR, 'index.html'), path.join(DIST_DIR, 'index.html'));
fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');

for (const dir of ['html', 'css', 'js', 'assets']) {
  const srcDir = path.join(ROOT_DIR, dir);
  if (fs.existsSync(srcDir)) {
    copyRecursive(srcDir, path.join(DIST_DIR, dir), dir === 'js');
  }
}

console.log('Static build complete in dist/');
