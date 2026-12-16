import { createServer } from 'node:http';
const fixture = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(
    JSON.stringify({
      error: false,
      data: /Specialities|Troubles|AppointmentsGroups/.test(req.url)
        ? { data: [], current_page: 1, last_page: 1, total: 0, per_page: 10 }
        : [],
      current_page: 1,
      last_page: 1,
      total: 0,
      per_page: 10,
    }),
  );
});
await new Promise((resolve) => fixture.listen(0, '127.0.0.1', resolve));
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '31789'],
  {
    windowsHide: true,
    stdio: ['ignore', 'ignore', 'inherit'],
    env: {
      ...process.env,
      WENAYA_API_URL: 'http://127.0.0.1:' + fixture.address().port,
      WENAYA_INDEXABLE: 'false',
      NEXT_TELEMETRY_DISABLED: '1',
    },
  },
);
const get = (path) =>
  fetch('http://127.0.0.1:31789' + path, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
try {
  for (let n = 0; n < 60; n++) {
    if (child.exitCode !== null) throw Error('startup');
    try {
      await get('/robots.txt');
      break;
    } catch {
      await wait(250);
    }
  }
  for (const path of [
    '/robots.txt',
    '/sitemap.xml',
    '/',
    '/en',
    '/about-us',
    '/en/about-us',
    '/contact-us',
    '/en/contact-us',
    '/corporate',
    '/en/corporate',
    '/clinique/wenaya-casablanca',
    '/en/clinic/wenaya-casablanca',
    '/login',
    '/en/checkout',
    '/.local/private-drafts/clinic.json',
    '/api/private-drafts',
    '/api/homepage',
    '/ar',
    '/ar/about-us',
    '/ar/contact-us',
    '/ar/articles',
    '/ar/search/all/all',
    '/blog',
  ]) {
    const r = await get(path),
      s = await r.text();
    console.log(
      path,
      r.status,
      r.headers.get('location') || '',
      r.headers.get('x-robots-tag'),
      s.match(/<title>(.*?)<\/title>/)?.[1],
      (s.match(/<h1[ >]/g) || []).length,
      s.match(/<link rel="canonical"[^>]+>/)?.[0],
    );
    if (path.startsWith('/ar') || path === '/blog') {
      assert.equal(r.status, 301);
      const target =
        { '/ar': '/', '/ar/search/all/all': '/search/all', '/blog': '/articles' }[path] ?? path.slice(3);
      assert.equal(r.headers.get('location'), target);
      continue;
    }
    assert.match(r.headers.get('x-robots-tag') || '', /noindex/);
    assert.doesNotMatch(
      s,
      /private-drafts|comment-contacter-wenaya-clinic-a-casablanca|how-to-contact-wenaya-clinic-in-casablanca/,
    );
    if (path === '/api/homepage') {
      assert.equal(r.status, 200);
      assert.ok(Array.isArray(JSON.parse(s).data.sections));
      continue;
    }
    if (path.startsWith('/.') || path.startsWith('/api/')) {
      assert.equal(r.status, 404);
      continue;
    }
    assert.equal(r.status, 200);
    if (!['/robots.txt', '/sitemap.xml', '/login', '/en/checkout'].includes(path)) {
      const visible = s
        .replace(/<(script|style)\b[^>]*>[^]*?<\/\1>/gi, '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .replaceAll('&#x27;', "'");
      const english = path.startsWith('/en');
      const expected = {
        '/': ['Votre santé, avec un temps d’avance.', 'Your health, one step ahead.'],
        '/about-us': [
          'Wenaya accompagne les personnes et les organisations',
          'Wenaya helps individuals and organizations',
        ],
        '/corporate': [
          'Cultivez le bien-être, récoltez la performance.',
          'Nurture well-being, drive performance.',
        ],
        '/clinique/wenaya-casablanca': [
          'À Casablanca, Wenaya Clinic réunit',
          'In Casablanca, Wenaya Clinic brings together',
        ],
      };
      const key = path.replace(/^\/en(?=\/|$)/, '').replace('/clinic/', '/clinique/') || '/';
      if (expected[key])
        assert.ok(visible.includes(expected[key][Number(english)]), path + ' positioning');
      if (key === '/about-us') {
        assert.ok(
          visible.includes(
            english ? 'platform in development' : 'plateforme technologique en développement',
          ),
        );
        assert.ok(
          visible.includes(english ? 'Understand · Act · Progress' : 'Comprendre · Agir · Progresser'),
        );
      }
      if (key === '/contact-us')
        for (const notice of ['D 342/2020', 'D 343/2020'])
          assert.ok(visible.includes(notice), path + ' ' + notice);
      const schemas = [
        ...s.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([^]*?)<\/script>/g),
      ].map((m) => JSON.parse(m[1]));
      if (key.includes('casablanca')) {
        const clinic = schemas
          .flatMap((x) => x['@graph'] ?? [x])
          .find((x) => x['@type'] === 'MedicalClinic' && x.name === 'Wenaya Clinic');
        assert.equal(clinic?.telephone, '+212666124035');
        assert.equal(clinic.address.addressLocality, 'Casablanca');
        assert.equal(clinic.openingHoursSpecification[0].opens, '09:00');
        assert.equal(clinic.openingHoursSpecification[0].closes, '19:00');
      }
      assert.equal((s.match(/<h1[ >]/g) || []).length, 1, path);
      assert.match(s, /<meta name="description" content="[^"]+"/);
      assert.ok(
        s.includes('rel="canonical" href="https://www.wenaya.com' + (path === '/' ? '' : path) + '"'),
        path,
      );
      const fr = path.replace(/^\/en(?=\/|$)/, '').replace('/clinic/', '/clinique/') || '/';
      const en = '/en' + (fr === '/' ? '' : fr.replace('/clinique/', '/clinic/'));
      const tags = s.match(/<link rel="alternate"[^>]*>/gi) || [];
      for (const [lang, route] of [
        ['fr-ma', fr],
        ['en-ma', en],
      ]) {
        assert.ok(
          tags.some(
            (tag) =>
              tag.toLowerCase().includes('hreflang="' + lang + '"') &&
              tag.includes('href="https://www.wenaya.com' + (route === '/' ? '' : route) + '"'),
          ),
          path + JSON.stringify(tags),
        );
      }
      if (path.endsWith('contact-us'))
        assert.ok(s.includes('tel:+212666124035') && s.includes('mailto:contact@wenaya.com'));
      if (path.endsWith('corporate')) assert.ok(s.includes('mailto:corporate@wenaya.com'));
    }
    if (path === '/robots.txt') assert.match(s, /Disallow: \//);
    if (path === '/sitemap.xml') assert.doesNotMatch(s, /<loc>/);
  }
} finally {
  child.kill();
  fixture.close();
}
