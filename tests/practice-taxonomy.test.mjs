import { test } from "node:test";
import assert from "node:assert/strict";
import { getTranslations } from "@/i18n";
import {
  PRACTICE_CATEGORY_MAP,
  PRACTICE_FILTER_KEYS,
  getPracticesPageAsync,
} from "@/lib/pratiques";
import { normalizeApiSpeciality } from "@/lib/practice-adapter";

process.env.WENAYA_API_URL = "https://api.example.test";

const EXPECTED_FILTER_KEYS = [
  "all",
  "manualTherapies",
  "mentalHealth",
  "nutrition",
  "holisticWellness",
  "childDevelopment",
  "soins",
];

const EXPECTED_LABELS = {
  fr: {
    all: "Toutes",
    manualTherapies: "Santé physique & mouvement",
    mentalHealth: "Santé mentale & cognitive",
    nutrition: "Nutrition & santé métabolique",
    holisticWellness: "Performance & bien-être",
    childDevelopment: "Développement de l’enfant",
    soins: "Soins",
  },
  en: {
    all: "All",
    manualTherapies: "Physical health & movement",
    mentalHealth: "Mental & cognitive health",
    nutrition: "Nutrition & metabolic health",
    holisticWellness: "Performance & well-being",
    childDevelopment: "Child development",
    soins: "Nursing",
  },
};

const DEPLOYED_ASSIGNMENTS = {
  4: "manualTherapies",
  16: "manualTherapies",
  9: "manualTherapies",
  22: "manualTherapies",
  25: "mentalHealth",
  11: "mentalHealth",
  7: "mentalHealth",
  8: "mentalHealth",
  13: "mentalHealth",
  14: "mentalHealth",
  5: "nutrition",
  24: "holisticWellness",
  6: "holisticWellness",
  12: "holisticWellness",
  23: "holisticWellness",
  18: "holisticWellness",
  2: "childDevelopment",
  3: "childDevelopment",
  26: "soins",
};

function apiSpeciality(id, overrides = {}) {
  return {
    id,
    fr_name: `Pratique ${id}`,
    en_name: `Practice ${id}`,
    fr_slug: `pratique-${id}`,
    en_slug: `practice-${id}`,
    description: "Description suffisamment longue pour etre consideree valide par l adaptateur.",
    category: null,
    is_visible: true,
    ...overrides,
  };
}

function paginator(records, { currentPage = 1, lastPage = 1, perPage = 12, total } = {}) {
  return Response.json({
    error: false,
    message: "OK",
    data: {
      current_page: currentPage,
      last_page: lastPage,
      per_page: perPage,
      total: total ?? records.length,
      data: records,
    },
  });
}

function withEnv(overrides, fn) {
  const saved = Object.fromEntries(Object.keys(overrides).map((k) => [k, process.env[k]]));
  for (const [k, v] of Object.entries(overrides)) {
    if (v === undefined) delete process.env[k]; else process.env[k] = v;
  }
  return Promise.resolve().then(fn).finally(() => {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k]; else process.env[k] = v;
    }
  });
}

function production(fn) {
  return withEnv({ NODE_ENV: "production", NEXT_PHASE: undefined }, fn);
}

function mockFetch(t, handler) {
  t.mock.method(globalThis, "fetch", async (url) => handler(url instanceof Request ? url.url : String(url)));
}

function pageNumber(url) {
  const value = new URL(url).searchParams.get("page");
  return value ? Number.parseInt(value, 10) : 1;
}

test("practice taxonomy: filter keys and category map are the deployed 7-key contract", () => {
  assert.deepEqual([...PRACTICE_FILTER_KEYS], EXPECTED_FILTER_KEYS);
  assert.deepEqual(Object.keys(PRACTICE_CATEGORY_MAP), EXPECTED_FILTER_KEYS);
  for (const key of EXPECTED_FILTER_KEYS) {
    assert.deepEqual(PRACTICE_CATEGORY_MAP[key], key === "all" ? [] : [key]);
  }
});

test("practice taxonomy: localized filter labels match deployed FR and EN copy", () => {
  for (const locale of ["fr", "en"]) {
    const { t } = getTranslations(locale);
    for (const [key, expected] of Object.entries(EXPECTED_LABELS[locale])) {
      assert.equal(t(`pratiques.filters.${key}`), expected, `${locale}.${key}`);
    }
  }
});

test("practice taxonomy: id-based category enrichment covers all 19 deployed specialities", () => {
  for (const [idStr, expected] of Object.entries(DEPLOYED_ASSIGNMENTS)) {
    const id = Number(idStr);
    const normalized = normalizeApiSpeciality(apiSpeciality(id, { category: null }), "fr");
    assert.ok(normalized, `id ${id} normalized`);
    assert.equal(normalized.category, expected, `id ${id} category`);
  }
});

test("practice taxonomy: blank backend category is enriched by id even for unknown new IDs", () => {
  const normalized = normalizeApiSpeciality(
    apiSpeciality(9001, { category: "   ", fr_name: "Nouvelle pratique", fr_slug: "nouvelle-pratique" }),
    "fr"
  );
  assert.equal(normalized?.category, "");
  assert.equal(normalized?.slug, "nouvelle-pratique-9001");
});

test("practice taxonomy: duplicate category query returns the full dataset (no filters)", async (t) => {
  const rows = [
    apiSpeciality(4),
    apiSpeciality(25),
    apiSpeciality(5),
    apiSpeciality(24),
    apiSpeciality(2),
    apiSpeciality(26),
  ];
  mockFetch(t, (url) => paginator(rows, { currentPage: pageNumber(url), lastPage: 1 }));
  await production(async () => {
    const result = await getPracticesPageAsync({ locale: "fr", category: "all" });
    assert.equal(result.total, rows.length);
    assert.equal(result.items.length, rows.length);
    assert.equal(result.loadError, false);
    assert.deepEqual(result.items.map((p) => p.category), [
      "manualTherapies",
      "mentalHealth",
      "nutrition",
      "holisticWellness",
      "childDevelopment",
      "soins",
    ]);
  });
});

test("practice taxonomy: each category filters the full remote dataset before pagination", async (t) => {
  const rows = [
    apiSpeciality(4),
    apiSpeciality(16),
    apiSpeciality(9),
    apiSpeciality(22),
    apiSpeciality(25),
    apiSpeciality(11),
    apiSpeciality(7),
    apiSpeciality(8),
    apiSpeciality(13),
    apiSpeciality(14),
    apiSpeciality(5),
    apiSpeciality(24),
    apiSpeciality(6),
    apiSpeciality(12),
    apiSpeciality(23),
    apiSpeciality(18),
    apiSpeciality(2),
    apiSpeciality(3),
    apiSpeciality(26),
  ];
  let calls = 0;
  mockFetch(t, (url) => {
    calls += 1;
    return paginator(rows, { currentPage: pageNumber(url), lastPage: 1 });
  });
  await production(async () => {
    for (const key of EXPECTED_FILTER_KEYS.slice(1)) {
      const expectedIds = rows
        .map((row) => row.id)
        .filter((id) => DEPLOYED_ASSIGNMENTS[id] === key);
      const result = await getPracticesPageAsync({ locale: "fr", category: key, page: 1, pageSize: 2 });
      assert.equal(result.total, expectedIds.length, `${key} total`);
      assert.equal(result.items.length, Math.min(2, expectedIds.length), `${key} page size`);
      assert.deepEqual(result.items.map((p) => p.liveId), expectedIds.slice(0, 2), `${key} first page`);
      assert.equal(result.hasMore, expectedIds.length > 2, `${key} hasMore`);
      assert.equal(result.loadError, false);
    }
    assert.equal(calls, EXPECTED_FILTER_KEYS.length - 1);
  });
});

test("practice taxonomy: search combines with category filter and respects pagination", async (t) => {
  const rows = [
    apiSpeciality(4, { fr_name: "Kinésithérapie du sport", description: "Rééducation après blessure." }),
    apiSpeciality(16, {
      fr_name: "Massothérapie",
      description: "Massage du sportif et récupération musculaire.",
    }),
    apiSpeciality(25, { fr_name: "Sophrologie", description: "Gestion du stress et du sport." }),
  ];
  mockFetch(t, (url) => paginator(rows, { currentPage: pageNumber(url), lastPage: 1 }));
  await production(async () => {
    const result = await getPracticesPageAsync({
      locale: "fr",
      category: "manualTherapies",
      search: "sport",
      page: 1,
      pageSize: 10,
    });
    assert.equal(result.total, 2);
    assert.deepEqual(result.items.map((p) => p.liveId), [4, 16]);
    assert.equal(result.loadError, false);

    const second = await getPracticesPageAsync({
      locale: "fr",
      category: "manualTherapies",
      search: "sport",
      page: 2,
      pageSize: 1,
    });
    assert.equal(second.total, 2);
    assert.deepEqual(second.items.map((p) => p.liveId), [16]);
    assert.equal(second.hasMore, false);
  });
});

test("practice taxonomy: genuinely empty result is not flagged as a load error", async (t) => {
  mockFetch(t, () => paginator([]));
  await production(async () => {
    const result = await getPracticesPageAsync({ locale: "fr", category: "childDevelopment" });
    assert.deepEqual(result.items, []);
    assert.equal(result.total, 0);
    assert.equal(result.hasMore, false);
    assert.equal(result.loadError, false);
  });
});

test("practice taxonomy: production API failure propagates instead of showing an empty filter", async (t) => {
  t.mock.method(console, "warn", () => {});
  mockFetch(t, () => new Response("unavailable", { status: 503 }));
  await production(async () => {
    await assert.rejects(
      getPracticesPageAsync({ locale: "en", category: "mentalHealth" }),
      /HTTP 503/
    );
  });
});
