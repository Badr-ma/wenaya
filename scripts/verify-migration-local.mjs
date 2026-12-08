import { httpRequest } from "../src/lib/http-request.ts";
import fs from 'node:fs/promises';

const base = new URL(process.argv[2] || 'http://localhost:3000');
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname)) throw new Error('Local verification server required.');
const decode = value => value.replace(/&amp;/g, '&').replace(/&apos;|&#39;/g, "'");
const excluded = path => /^\/(?:en\/)?(?:produits|shop|boutique)(?:\/|$)/.test(path);
const paths = new Map();
function add(url, source) {
  const parsed = new URL(decode(url), base);
  const path = parsed.pathname + parsed.search;
  if (excluded(path)) return;
  const sources = paths.get(path) || [];
  if (!sources.includes(source)) sources.push(source);
  paths.set(path, sources);
}
const inventory = JSON.parse(await fs.readFile('docs/audit/2026-11-12-live-sitemap-inventory.json', 'utf8'));
for (const sitemap of inventory.sitemaps) for (const url of sitemap.urls) add(url, 'historical sitemap snapshot: November 12');
const config = await fs.readFile('next.config.ts', 'utf8');
for (const match of config.matchAll(/source:\s*"([^"]+)"\s*,\s*destination:\s*"([^"]+)"\s*,\s*statusCode:\s*301/g)) {
  if (!match[1].includes(':') && !match[1].includes('(')) add(match[1], 'literal configured redirect');
}
const sitemapResponse = await httpRequest(new URL('/sitemap.xml', base));
if (!sitemapResponse.ok) throw new Error(`Sitemap HTTP ${sitemapResponse.status}`);
for (const match of (await sitemapResponse.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) add(match[1], 'current sitemap');
// These removed demo-profile aliases have no live equivalent; preserve an honest
// direct 404 rather than inventing a replacement practitioner or a soft 404.
const retiredBookingSlugs = ['dr-amal-benali', 'khalid-ouazzani', 'nadia-tazi', 'yassine-el-amrani', 'sara-mansouri', 'mehdi-irzi', 'najat-berrada', 'omar-tazi', 'fatima-zahra-alami'];
for (const prefix of ['', '/en']) for (const slug of retiredBookingSlugs) add(`${prefix}/professional/${slug}/booking`, 'retired demo booking alias: expected direct 404');
const report = {
  checkedAt: new Date().toISOString(), base: base.origin, submissionsPerformed: false, shopExcluded: true,
  limitation: 'Historical coverage is limited to the saved public sitemap and literal configured redirects. No Search Console/export or server-log inventory was supplied. Staging noindex is intentional.',
  rows: [], issues: [],
};
const queue = [...paths];
async function worker() {
  while (queue.length) {
    const [path, sources] = queue.shift();
    const row = { path, sources, expectedStatus: sources.some(source => source.startsWith('retired')) ? 404 : 200, hops: [], issues: [] };
    try {
      let current = new URL(path, base);
      for (let hop = 0; hop < 5; hop++) {
        const response = await httpRequest(current, { redirect: 'manual', signal: AbortSignal.timeout(60000) });
        const html = await response.text();
        const location = response.headers.get('location');
        row.hops.push({ path: current.pathname + current.search, status: response.status, location });
        if (response.status >= 300 && response.status < 400 && location) {
          if (response.status !== 301) row.issues.push('Redirect is not 301');
          const target = new URL(location, current);
          if (!['localhost', '127.0.0.1', '[::1]', 'www.wenaya.com', 'wenaya.com'].includes(target.hostname)) throw new Error('External redirect destination');
          current = new URL(target.pathname + target.search, base);
          continue;
        }
        if (response.status !== row.expectedStatus) row.issues.push(`Final HTTP ${response.status}; expected ${row.expectedStatus}`);
        if (row.expectedStatus === 404 && row.hops.length !== 1) row.issues.push('Retired demo alias should return a direct 404');
        if (response.status === 200) {
          const body = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
          row.h1Count = (body.match(/<h1\b/gi) || []).length;
          row.canonical = decode(html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1] || '');
          if (row.h1Count !== 1) row.issues.push(`H1 count ${row.h1Count}`);
          if (!row.canonical.startsWith('https://www.wenaya.com')) row.issues.push('Missing production canonical');
          if (sources.includes('current sitemap')) {
            if (row.hops.length !== 1) row.issues.push('Current sitemap URL redirects');
            const canonical = new URL(row.canonical || current);
            if (canonical.pathname + canonical.search !== path) row.issues.push('Current sitemap canonical mismatch');
          }
        }
        break;
      }
      if (row.hops.length > 2) row.issues.push('Redirect chain exceeds one hop');
    } catch (error) { row.issues.push(error.message); }
    report.rows.push(row);
    for (const issue of row.issues) report.issues.push({ path, issue });
  }
}
await Promise.all([worker(), worker(), worker()]);
report.rows.sort((a, b) => a.path.localeCompare(b.path));
report.totals = { urls: report.rows.length, historical: report.rows.filter(row => row.sources.some(source => source.startsWith('historical'))).length, currentSitemap: report.rows.filter(row => row.sources.includes('current sitemap')).length, retiredDemoAliases: report.rows.filter(row => row.expectedStatus === 404).length, issues: report.issues.length };
await fs.writeFile('docs/audit/2026-11-16-migration-verification.json', JSON.stringify(report, null, 2) + '\n');
const csv = value => '"' + String(value).replaceAll('"', '""') + '"';
const rows = [['Source path', 'Inventory sources', 'Expected final HTTP', 'HTTP path', 'Canonical', 'Issues'], ...report.rows.map(row => [row.path, row.sources.join('; '), row.expectedStatus, row.hops.map(hop => `${hop.status} ${hop.path}`).join(' -> '), row.canonical || '', row.issues.join('; ')])];
await fs.writeFile('docs/audit/2026-11-16-migration-matrix.csv', rows.map(row => row.map(csv).join(',')).join('\n') + '\n');
console.log(JSON.stringify({ ...report.totals, issues: report.issues, limitation: report.limitation }, null, 2));
if (report.issues.length) process.exitCode = 1;
