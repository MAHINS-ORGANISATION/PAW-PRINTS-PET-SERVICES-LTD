#!/usr/bin/env node
/**
 * Strips embedded metadata from bundled raster assets (offline-safe; smaller uploads).
 * Requires `exiftool` on PATH: https://exiftool.org/
 * Usage: npm run strip-metadata
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const assetsDir = path.join(root, 'assets', 'images');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(png|jpe?g|webp|heic)$/i.test(name)) out.push(p);
  }
  return out;
}

try {
  execSync('exiftool -ver', { stdio: 'ignore' });
} catch {
  console.warn('[strip-metadata] exiftool not found; skip. Install: https://exiftool.org/');
  process.exit(0);
}

const files = walk(assetsDir);
if (files.length === 0) {
  console.log('[strip-metadata] No images under assets/images');
  process.exit(0);
}

for (const f of files) {
  try {
    execSync(`exiftool -q -overwrite_original -all= "${f}"`, { stdio: 'inherit' });
  } catch {
    console.warn('[strip-metadata] failed:', f);
  }
}
console.log(`[strip-metadata] processed ${files.length} file(s)`);
