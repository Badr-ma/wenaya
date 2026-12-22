import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

test('a page that reads searchParams never declares generateStaticParams (500 after a build without API)', () => {
  const both = files('src/app').filter((f) => /page\.tsx$/.test(f)).filter((f) => {
    const source = readFileSync(f, 'utf8');
    return /export (async )?function generateStaticParams/.test(source) && /searchParams/.test(source);
  });
  assert.deepEqual(both, []);
});

test('the Dockerfile never replaces .env settings with empty values', () => {
  const docker = readFileSync('Dockerfile', 'utf8');
  assert.doesNotMatch(docker, /^ENV .*(WENAYA_|NEXT_PUBLIC_)/m);
  assert.doesNotMatch(docker, /^ARG WENAYA_INDEXABLE=true/m, 'indexing is never on by default');
  for (const name of ['WENAYA_INDEXABLE', 'NEXT_PUBLIC_SITE_URL', 'WENAYA_API_URL', 'NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL', 'NEXT_PUBLIC_PAYMENTS_PUBLIC_URL'])
    assert.match(docker, new RegExp('^ARG ' + name + '\\s*$', 'm'));
});
