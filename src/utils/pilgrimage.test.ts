import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  buildOpenStreetMapUrl,
  filterGalleryPhotos,
  formatMediaTime,
  resolveActiveSection,
  stepLightboxIndex,
  validateContactInput,
  type GalleryPhoto,
} from './pilgrimage';

const SAMPLE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'p1',
    src: '/a.jpg',
    primaryCategory: 'sunrise',
    categories: ['sunrise', 'summit'],
    aspect: 'wide',
    title: { si: 'හිරු උදාව', en: 'Sunrise' },
    caption: { si: 'විස්තරය', en: 'Caption' },
    location: { si: 'උඩ මළුව', en: 'Uda Maluwa' },
  },
  {
    id: 'p2',
    src: '/b.jpg',
    primaryCategory: 'night',
    categories: ['night', 'clouds'],
    aspect: 'tall',
    title: { si: 'රාත්‍රී වන්දනාව', en: 'Night Climb' },
    caption: { si: 'විස්තරය', en: 'Caption' },
    location: { si: 'මහගිරිදඹ', en: 'Mahagiri Damba' },
  },
];

test('filterGalleryPhotos returns all photos for "all" and matches primary or secondary categories', () => {
  assert.equal(filterGalleryPhotos(SAMPLE_PHOTOS, 'all').length, 2);
  assert.equal(filterGalleryPhotos(SAMPLE_PHOTOS, 'sunrise').length, 1);
  assert.equal(filterGalleryPhotos(SAMPLE_PHOTOS, 'clouds').length, 1);
  assert.equal(filterGalleryPhotos(SAMPLE_PHOTOS, 'nature').length, 0);
});

test('stepLightboxIndex wraps forward and backward cleanly', () => {
  assert.equal(stepLightboxIndex(0, 3, 'next'), 1);
  assert.equal(stepLightboxIndex(2, 3, 'next'), 0);
  assert.equal(stepLightboxIndex(0, 3, 'prev'), 2);
  assert.equal(stepLightboxIndex(1, 3, 'prev'), 0);
  assert.equal(stepLightboxIndex(0, 0, 'next'), -1);
});

test('formatMediaTime formats seconds into m:ss', () => {
  assert.equal(formatMediaTime(0), '0:00');
  assert.equal(formatMediaTime(9), '0:09');
  assert.equal(formatMediaTime(162.8), '2:42');
  assert.equal(formatMediaTime(-5), '0:00');
});

test('map URL builders preserve verified coordinates', () => {
  const gmaps = buildGoogleMapsDirectionsUrl(6.8096, 80.4994, 'Sri Pada');
  assert.match(gmaps, /6\.8096%2C80\.4994|6\.8096,80\.4994/);
  const osm = buildOpenStreetMapUrl(6.8096, 80.4994, 15);
  assert.equal(
    osm,
    'https://www.openstreetmap.org/?mlat=6.8096&mlon=80.4994#map=15/6.8096/80.4994'
  );
});

test('validateContactInput validates name, email, and message length', () => {
  const invalid = validateContactInput(
    { name: 'A', email: 'not-an-email', topic: 'General', message: 'Hi' },
    'en'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactInput(
    {
      name: 'Kasun Perera',
      email: 'kasun@example.com',
      topic: 'Routes',
      message: 'Looking for Unduvap Poya pilgrimage route information.',
    },
    'si'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('resolveActiveSection picks the latest section whose top passed cursor', () => {
  const offsets = [
    { id: 'home', top: 0 },
    { id: 'about', top: 800 },
    { id: 'routes', top: 1800 },
    { id: 'gallery', top: 2800 },
  ];
  assert.equal(resolveActiveSection(offsets, 0), 'home');
  assert.equal(resolveActiveSection(offsets, 700), 'about');
  assert.equal(resolveActiveSection(offsets, 2000), 'routes');
  assert.equal(resolveActiveSection(offsets, 3200), 'gallery');
});
