// Copies the web app into www/ for the iOS build (Capacitor serves www/).
import { rmSync, mkdirSync, cpSync, readdirSync } from 'node:fs';
const out = 'www';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
const files = readdirSync('.').filter(f =>
  f === 'index.html' || f === 'manifest.json' || /\.png$/.test(f) && !/^icon-1024/.test(f));
files.forEach(f => cpSync(f, `${out}/${f}`));
cpSync('fonts', `${out}/fonts`, { recursive: true });
console.log('Built www/ with', files.length + 1, 'entries');
