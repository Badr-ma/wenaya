import { httpRequest } from "../src/lib/http-request.ts";
import fs from 'node:fs/promises';

const base = new URL(process.argv[2] || 'http://localhost:3000');
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname)) throw new Error('Local verification server required.');
const report = { checkedAt: new Date().toISOString(), base: base.origin, shopExcluded: true, submissionsPerformed: false, checks: [], issues: [] };
const snapshots = new Map();
const decode = value => value.replace(/&(?:amp|#38);/g, '&').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"');
const strip = html => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
function check(name, pass, evidence) {
  report.checks.push({ name, pass, evidence });
  if (!pass) report.issues.push({ name, evidence });
}
async function read(path) {
  const response = await httpRequest(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(45000) });
  const html = await response.text();
  const body = strip(html);
  return { response, html, body, text: decode(body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')) };
}
const scope = ['/', '/en', '/about-us', '/en/about-us', '/corporate', '/en/corporate', '/privacy-policy', '/en/privacy-policy', '/contact-us?type=booking', '/en/contact-us?type=booking', '/contact-us?type=booking&subject=bilans', '/en/contact-us?type=booking&subject=bilans', '/clinique/wenaya-casablanca', '/en/clinic/wenaya-casablanca', '/soins-a-domicile', '/pratiques', '/en/pratiques', '/pratiques?page=2', '/en/pratiques?page=2', '/pratiques/neuropsychologie', '/en/pratiques/neuropsychologie', '/professional/amine-bennani', '/en/professional/amine-bennani'];
for (const path of scope) {
  const result = await read(path);
  snapshots.set(path, result);
  check(`page ${path}`, result.response.status === 200 && (result.body.match(/<h1\b/g) || []).length === 1, { status: result.response.status });
  check(`staging noindex ${path}`, /name="robots"[^>]*content="[^"]*noindex/.test(result.html) && /noindex/.test(result.response.headers.get('x-robots-tag') || ''));
  check(`CNDP ${path}`, result.text.includes('D 342/2020') && result.text.includes('D 343/2020'));
}
const robots = await read('/robots.txt');
check('robots disallows staging', /Disallow:\s*\//.test(robots.html) && !/Allow:\s*\//.test(robots.html));
for (const path of ['/', '/en', '/corporate', '/en/corporate']) {
  const { text } = snapshots.get(path);
  check(`no unsupported static proof ${path}`, !/99\s*%|96\s*%|[−-]40\s*%|35\+?\s*(?:thérapeutes|therapists)|148\s*(?:avis|Google)|chiffrement de bout en bout|end-to-end encryption|audit indépendant|independent audit|serveurs sécurisés au Maroc/.test(text));
}
check('homepage editorial instruction removed', !/doivent refléter uniquement|must reflect only/.test(snapshots.get('/').text + snapshots.get('/en').text));
for (const locale of ['fr', 'en']) {
  const prefix = locale === 'en' ? '/en' : '';
  const privacy = snapshots.get(`${prefix}/privacy-policy`);
  const sections = [...privacy.body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => ({ title: decode(m[1]), body: decode(m[2]) }));
  check(`privacy sections paired ${locale}`, sections.length === 11 && sections.some(s => /droits|Rights/.test(s.title) && /accès|access/.test(s.body)) && sections.some(s => /Cookies/.test(s.title) && /cookies/i.test(s.body)));
  for (const kind of ['contact', 'corporate']) {
    const path = kind === 'contact' ? `${prefix}/contact-us?type=booking` : `${prefix}/corporate`;
    const form = snapshots.get(path).body.match(/<form\b[\s\S]*?<\/form>/)?.[0] || '';
    check(`request consent ${locale} ${kind}`, form.includes(`id="${kind}-privacy-consent"`) && /type="checkbox"[^>]*required|type="checkbox"[^>]*aria-required="true"/.test(form) && /privacy-policy/.test(form) && form.includes('D 342/2020'));
  }
  const assessment = snapshots.get(`${prefix}/contact-us?type=booking&subject=bilans`).body;
  check(`assessment intent ${locale}`, /value="assessment"[^>]*selected|selected=""[^>]*value="assessment"/.test(assessment));
  const listing = snapshots.get(`${prefix}/pratiques`).body;
  const second = snapshots.get(`${prefix}/pratiques?page=2`);
  check(`practice pagination anchor ${locale}`, listing.includes(`href="${prefix}/pratiques?page=2"`));
  check(`page two canonical ${locale}`, second.html.includes(`${prefix}/pratiques?page=2`));
  check(`corrected categories ${locale}`, listing.includes(locale === 'fr' ? 'Développement de l’enfant' : 'Child development'));
  const neuro = snapshots.get(`${prefix}/pratiques/neuropsychologie`);
  check(`local assessment metadata ${locale}`, /<title>[^<]*Casablanca/.test(neuro.html));
  for (const slug of ['orthophonie', 'psychomotricite', 'psychologie', 'psychotherapie']) check(`relevant neuropsychology link ${locale} ${slug}`, neuro.body.includes(`href="${prefix}/pratiques/${slug}"`));
  const corporate = snapshots.get(`${prefix}/corporate`).body;
  const general = snapshots.get(prefix || '/').body;
  for (const hostPath of ['linkedin.com/company/wenaya', 'instagram.com/wenaya_maroc/', 'facebook.com/WenayaMaroc/', 'tiktok.com/@wenaya_maroc']) check(`shared socials ${locale} ${hostPath}`, corporate.includes(hostPath) && general.includes(hostPath));
}
const clinic = snapshots.get('/clinique/wenaya-casablanca').text;
check('clinic promise and encoding', !/en 2 clics|&nbsp;|&amp;nbsp;/.test(clinic));
check('clinic homecare availability', !/24h\/24|24\/7/.test(clinic));
const homecare = snapshots.get('/soins-a-domicile').text;
check('homecare emergency limits', homecare.includes('ne remplace pas un service d’urgence') && !/support 24h\/24|Disponible 24h\/24/.test(homecare));
for (const oldPath of ['/parcours-de-soins/tecar-th%C3%A9rapie', '/parcours-de-soins/sant%C3%A9-holistique', '/parcours-de-soins/grossesse-&-maternit%C3%A9']) {
  const result = await read(oldPath);
  const location = result.response.headers.get('location');
  check(`historical 301 ${oldPath}`, result.response.status === 301 && Boolean(location), { status: result.response.status, location });
  if (location) check(`historical destination ${oldPath}`, (await read(location)).response.status === 200);
}
const sitemap = await read('/sitemap.xml');
const urls = [...sitemap.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decode(m[1]));
check('production canonical sitemap', urls.length > 0 && urls.every(url => url.startsWith('https://www.wenaya.com/') || url === 'https://www.wenaya.com'));
report.sitemapEntries = urls.length;
await fs.writeFile('docs/audit/2026-11-15-verification.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ checks: report.checks.length, issues: report.issues, sitemapEntries: report.sitemapEntries, submissionsPerformed: false }, null, 2));
if (report.issues.length) process.exitCode = 1;
