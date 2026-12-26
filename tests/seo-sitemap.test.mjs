import test from 'node:test';
import assert from 'node:assert/strict';
import { mockHttp } from './helpers/mock-http.mjs';
test('production discovery, reciprocal alternates and private exclusions during outage', async (t) => {
  Object.assign(process.env, {
    WENAYA_INDEXABLE: 'true',
    // Older releases still configure the redirecting www host.
    NEXT_PUBLIC_SITE_URL: 'https://www.wenaya.com',
    WENAYA_API_URL: 'https://api.wenaya.com',
  });
  mockHttp(t, (url) =>
    url.includes('/public/articles?')
      ? Response.json({
          current_page: 1,
          last_page: 1,
          per_page: 10,
          total: 2,
          data: [
            { id: 1, slug: 'published', locked: false, updated_at: 'invalid' },
            { id: 2, slug: 'private-example', locked: false, status: 'draft' },
          ],
        })
      : new Response('', { status: 404 }),
  );
  const robots = (await import('@/app/robots')).default();
  assert.equal(robots.sitemap, 'https://wenaya.com/sitemap.xml');
  assert.equal(robots.rules[0].userAgent, '*');
  assert.equal(robots.rules[0].allow, '/');
  const rows = await (await import('@/app/sitemap')).default();
  const urls = new Map(rows.map((r) => [r.url, r]));
  assert.equal(urls.size, rows.length);
  assert.ok(urls.has('https://wenaya.com/articles/published'));
  assert.ok(!urls.has('https://wenaya.com/en/articles/published'));
  for (const row of rows) {
    assert.equal(new URL(row.url).origin, 'https://wenaya.com');
    assert.doesNotMatch(
      row.url,
      /private-example|\/(terms-of-sale|admin|api|login|signup|checkout|panier|customer|compte|configurator|configurateur|personal-info)(\/|$)|&(?!amp;)/,
    );
    const pair = row.alternates?.languages;
    if (pair) {
      assert.equal(pair['x-default'], pair['fr-MA']);
      assert.ok([pair['fr-MA'], pair['en-MA']].includes(row.url));
      for (const key of ['fr-MA', 'en-MA', 'x-default'])
        assert.deepEqual(urls.get(pair[key])?.alternates?.languages, pair, row.url);
    }
  }
});
test('crawler rules allow discovery only on an authorized release', async () => {
  const { default: robots } = await import('@/app/robots');
  const rules = robots().rules;
  for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot']) {
    const rule = rules.find((r) => r.userAgent === bot) ?? rules.find((r) => r.userAgent === '*');
    assert.equal(rule.allow, '/');
    for (const url of [
      '/',
      '/en',
      '/contact-us',
      '/en/about-us',
      '/_next/static/chunks/app.js',
      '/sitemap.xml',
    ])
      assert.ok(!rule.disallow.some((prefix) => url.startsWith(prefix)), bot + ' ' + url);
    assert.ok(rule.disallow.includes('/api/'));
    assert.ok(rule.disallow.includes('/admin'));
  }
});
