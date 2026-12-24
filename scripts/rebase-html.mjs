// Prefixes root-relative links in the built HTML with the base path, for hosting in a
// sub-folder such as GitHub Pages (https://user.github.io/indiatour/).
// Usage: BASE_PATH=/indiatour/ node scripts/rebase-html.mjs   (does nothing when BASE_PATH is "/" or unset)
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
if (base === '/') process.exit(0);
const prefix = base.slice(0, -1); // "/indiatour"

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk('dist');

// href="/x", src="/x", poster, action, data-* attributes; skip protocol-relative "//" and paths already prefixed
const attr = new RegExp(`(\\s(?:href|src|poster|action|data-[\\w-]+)=["'])/(?!/|${prefix.slice(1)}/)`, 'g');
const json = new RegExp(`(&quot;|")/(?!/|${prefix.slice(1)}/)([\\w-]+/)`, 'g'); // paths inside data-* JSON
let changed = 0;
for (const f of files) {
  const s = readFileSync(f, 'utf8');
  const out = s.replace(attr, `$1${base}`).replace(/(\sdata-[\w-]+=')(\[[^']*\])'/g, (m, a, j) => a + j.replace(json, `$1${base}$2`) + "'");
  if (out !== s) { writeFileSync(f, out); changed++; }
}
console.log(`rebase-html: ${changed} of ${files.length} pages prefixed with ${base}`);
