// Writes the version into www/js/app.js and README.md, and the list of files with their stamps into www/sw.js.
// Runs before every test, so the offline copy always matches the game. Run: npm run pack
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url), www = new URL('www/', root), at = p => new URL(p, www);
const swap = (url, re, to) => { const a = readFileSync(url, 'utf8'); if (!re.test(a)) throw Error('nothing to replace in ' + url.pathname); const b = a.replace(re, () => to); if (a != b) writeFileSync(url, b); };
const { version } = JSON.parse(readFileSync(new URL('package.json', root)));
swap(at('js/app.js'), /const VER='[^']*'/, `const VER='${version}'`);
swap(new URL('README.md', root), /Verzija \d+\.\d+\.\d+/, 'Verzija ' + version);
const skip = /^(sw\.js|img\/share\.jpg)$|LICENSE|(^|\/)\./;
const files = readdirSync(www, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replaceAll('\\', '/').split('/www/').pop().replace(/^\/+/, '').replace(/\/+/g, '/')).filter(p => !skip.test(p)).sort();
const list = Object.fromEntries(files.map(p => [p, createHash('sha256').update(readFileSync(at(p))).digest('hex').slice(0, 12)]));
swap(at('sw.js'), /const FILES=\{[^}]*\}/, 'const FILES=' + JSON.stringify(list).replaceAll(',', ',\n '));
console.log(`Packed ${version}: ${files.length} files`);
