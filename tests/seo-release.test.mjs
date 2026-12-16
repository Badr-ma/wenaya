import test from 'node:test';
import assert from 'node:assert/strict';
import { isIndexingEnabled } from '@/lib/indexing-policy';
import { publicArticle, lookupArticleBySlug, getArticlesPage } from '@/lib/blog-articles-api';
import { mockHttp } from './helpers/mock-http.mjs';
import { readFileSync } from 'node:fs';
const prod = {
  NEXT_PUBLIC_SITE_URL: 'https://www.wenaya.com',
  WENAYA_API_URL: 'https://api.wenaya.com',
};
test('release needs explicit opt-in and production origins', () => {
  assert.equal(isIndexingEnabled(prod), false);
  for (const override of [
    { NODE_ENV: 'development' },
    { VERCEL_ENV: 'preview' },
    { NEXT_PUBLIC_SITE_URL: 'https://www.wenaya.com:5000' },
    { WENAYA_INDEXABLE: 'yes' },
    { NEXT_PUBLIC_SITE_URL: undefined },
  ])
    assert.equal(isIndexingEnabled({ ...prod, WENAYA_INDEXABLE: 'true', ...override }), false);
});
test('private articles excluded from listing and direct lookup', async (t) => {
  process.env.WENAYA_API_URL = 'https://dev-api.wenaya.com';
  const ok = { slug: 'public', id: 1, locked: false, is_visible: true, title: 'Public' };
  const blocked = [
    { locked: true },
    { locked: undefined },
    { status: 'draft' },
    { is_visible: false },
    { is_private: true },
    { published: false },
    { slug: '../login' },
    { slug: '%2e%2e' },
  ].map((x) => ({ ...ok, ...x }));
  for (const row of blocked) assert.equal(publicArticle(row), false);
  let current;
  mockHttp(t, (url) =>
    Response.json(
      url.includes('?')
        ? { current_page: 1, last_page: 1, per_page: 10, total: 9, data: [ok, ...blocked] }
        : current,
    ),
  );
  assert.deepEqual(
    (await getArticlesPage()).articles.map((a) => a.slug),
    ['public'],
  );
  for (current of blocked) assert.equal((await lookupArticleBySlug('public')).status, 'not-found');
});
test('staging sitemap is empty before fetching any data', async () => {
  process.env.WENAYA_INDEXABLE = 'false';
  const { default: sitemap } = await import('@/app/sitemap');
  assert.deepEqual(await sitemap(), []);
});
test('shared article body has one canonical and no invented translation', () => {
  for (const path of ['(fr)', '(en)/en']) {
    const page = readFileSync('src/app/' + path + '/articles/[slug]/page.tsx', 'utf8');
    assert.ok(page.includes('canonical: `${SITE_URL}/articles/${slug}`'));
    assert.doesNotMatch(page, /languageAlternates|inLanguage/);
  }
});
test('practitioner markup avoids assumed credentials, ratings and medical treatments', () => {
  for (const dir of ['(fr)', '(en)/en']) {
    const page = readFileSync('src/app/' + dir + '/professional/[slug]/page.tsx', 'utf8');
    assert.match(page, /"@type": "Person"/);
    assert.doesNotMatch(
      page,
      /Physician|medicalSpecialty|MedicalProcedure|aggregateRating|jsonLd.review|specialist.rating/,
    );
  }
});
test('staging denies every crawler and advertises no sitemap', async () => {
  const { default: robots } = await import('@/app/robots');
  assert.deepEqual(robots(), { rules: { userAgent: '*', disallow: '/' } });
  for (const url of [
    'https://api.wenaya.com/dev',
    'https://api.wenaya.com?preview=1',
    'https://test@api.wenaya.com',
  ])
    assert.equal(isIndexingEnabled({ ...prod, WENAYA_INDEXABLE: 'true', WENAYA_API_URL: url }), false);
});
test('public homepage never reads the draft when published content is absent or invalid', async (t) => {
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.invalid';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'fixture';

  const { getHomepagePublished } = await import('@/lib/homepage');
  const { DEFAULT_SECTIONS } = await import('@/lib/homepage-types');
  const calls = [];
  let published;
  t.mock.method(globalThis, 'fetch', async (_url, init) => {
    const request = JSON.parse(init.body);
    const pipeline = Array.isArray(request[0]);
    const [, key] = pipeline ? request[0] : request;
    calls.push(key);
    const value =
      key === 'admin:homepage:published' ? published : { sections: [{ id: 'private-draft' }] };
    const result = { result: value === null ? null : JSON.stringify(value) };
    return Response.json(pipeline ? [result] : result);
  });
  for (published of [null, { sections: 'invalid' }]) {
    assert.deepEqual((await getHomepagePublished()).sections, DEFAULT_SECTIONS);
  }
  published = { sections: [{ id: 'approved-public' }] };
  assert.deepEqual(await getHomepagePublished(), published);
  assert.deepEqual(calls, Array(3).fill('admin:homepage:published'));
});
