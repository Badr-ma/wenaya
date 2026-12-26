import { mockHttp } from "./helpers/mock-http.mjs";
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLiveProfessionalBySlug } from '@/lib/professionals-detail';

process.env.WENAYA_API_URL = 'https://api.example.test';

test('approved API services retain their prices, including 1 MAD, without rewriting profile information', async (t) => {
  const services = [
    { id: 191, name: 'Réunion pédagogique', price: 1, duration: 30, type: 'video' },
    { id: 126, name: 'Bilan Neuropsychologie', price: 1000, duration: 90, type: 'practice' },
  ];
  let reviewsUrl;
  mockHttp(t, async (input) => {
    const url = String(input);
    if (url.includes('getProfessionalBySlug')) return Response.json({ error: false, data: {
      user: { id: 42, first_name: 'Test', last_name: 'Professional', slug: 'test-professional', username: 'RawUserName' },
      professional: { slug: 'test-professional', appointment_information: '<p>Bilan neuropsychologique : 4000 dhs</p>' },
      specialities: [{ id: 7, fr_name: 'Neuropsychologie', en_name: 'Neuropsychology' },
        { id: 8, fr_name: 'Psychologie', en_name: 'Psychology' }],
    } });
    if (url.includes('getAllSpecialityWithCaresByProfessional')) return Response.json({ error: false, data: {
      specialities: [
        { id: 7, name: 'Neuropsychologie', cares: [{ id: 1, name: 'Care', services: [services[0]] }] },
        { id: 8, name: 'Psychologie', cares: [{ id: 2, name: 'Care', prices: [services[1]] }] },
      ], packs: [],
    } });
    reviewsUrl = url;
    return Response.json({ error: false, data: { reviews: { data: [], total: 0 } } });
  });
  const professional = await getLiveProfessionalBySlug('test-professional', 'fr');
  assert.equal(professional.services.length, 2);
  assert.equal(new URL(reviewsUrl).pathname, '/api/v1/getReviewsByProfessionalSlug/test-professional');
  assert.equal(professional.availabilityApi.userName, 'RawUserName');
  assert.deepEqual(professional.services.map(s => ({ id: s.id, price: s.price, duration: s.duration })), [
    { id: '191', price: '1 MAD', duration: '30 min' },
    { id: '126', price: '1000 MAD', duration: '90 min' },
  ]);
  assert.deepEqual(professional.services.map(s => s.bookingSpecialty), [
    { id: '7', label: 'Neuropsychologie' }, { id: '8', label: 'Psychologie' },
  ]);
  const english = await getLiveProfessionalBySlug('test-professional', 'en');
  assert.deepEqual(english.services.map(s => s.bookingSpecialty), [
    { id: '7', label: 'Neuropsychology' }, { id: '8', label: 'Psychology' },
  ]);
  assert.match(professional.appointmentInfo.join(' '), /4000 dhs/);
});

test('service availability forwards the company and handles a fully occupied day', async t => {
  const { getProfessionalAvailableTimes } = await import('@/lib/professional-availability');
  const calls = [];
  mockHttp(t, async (input, options) => {
    calls.push([new URL(input).searchParams.get('service_id'), options.headers.get('company')]);
    const times = calls.length === 1 ? [{ start: '09:00', end: '09:45', isReserved: false }] : [];
    return Response.json({ error: false, data: { available: times.length > 0, times } });
  });
  const open = await getProfessionalAvailableTimes(42, '2027-02-01', 'clinic-a', 15);
  assert.equal(open.slots[0].end, '09:45');
  const busy = await getProfessionalAvailableTimes(42, '2027-02-01', 'clinic-b', 23);
  assert.equal(busy.reason, 'unavailable');
  assert.deepEqual(calls, [['15', 'clinic-a'], ['23', 'clinic-b']]);
});
