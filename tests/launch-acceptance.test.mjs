import { test } from 'node:test';
import assert from 'node:assert/strict';
import fr from '@/i18n/fr';
import en from '@/i18n/en';
import { getPrivacySections } from '@/lib/privacy-policy';
import { isIndexingEnabled } from '@/lib/indexing-policy';

const production = { WENAYA_INDEXABLE: "true", WENAYA_API_URL: 'https://api.wenaya.com', NEXT_PUBLIC_SITE_URL: 'https://www.wenaya.com' };

test('development API cannot be indexed just because canonicals point to production', () => {
  assert.equal(isIndexingEnabled({ ...production, WENAYA_API_URL: 'https://dev-api.wenaya.com' }), false);
  assert.equal(isIndexingEnabled({ ...production, WENAYA_API_URL: 'https://dev-api.wenaya.com', WENAYA_INDEXABLE: 'true' }), false);
  assert.equal(isIndexingEnabled({ NEXT_PUBLIC_SITE_URL: production.NEXT_PUBLIC_SITE_URL }), false);
});

test('indexing is limited to production and respects staging configuration', () => {
  assert.equal(isIndexingEnabled(production), true);
  assert.equal(isIndexingEnabled({ ...production, WENAYA_INDEXABLE: 'false' }), false);
  assert.equal(isIndexingEnabled({ ...production, VERCEL_ENV: 'preview' }), false);
  assert.equal(isIndexingEnabled({ ...production, NEXT_PUBLIC_SITE_URL: 'https://dev-website.wenaya.com' }), false);
  assert.equal(isIndexingEnabled({ ...production, NEXT_PUBLIC_SITE_URL: 'http://localhost:3000' }), false);
});

for (const [locale, translation] of Object.entries({ fr, en })) {
  test(`${locale}: privacy rights, security, cookies and changes have the right headings`, () => {
    const sections = getPrivacySections(translation.confidentialite.sections, translation.confidentialite.content);
    assert.equal(sections.length, translation.confidentialite.sections.length);
    assert.ok(sections.every(section => section.title && section.body));
    const find = key => sections.find(section => section.key === key);
    assert.match(find('security').title, /Sécurité|Security/);
    assert.match(find('rights').title, /droits|Rights/);
    assert.match(find('cookies').title, /Cookies/);
    assert.match(find('policyChanges').title, /Modifications|Changes/);
    assert.match(find('cookies').body, /cookies/i);
    assert.match(find('rights').body, /accès|access/i);
  });
}
