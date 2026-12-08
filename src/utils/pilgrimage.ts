export type Language = 'si' | 'en';

export type GalleryCategoryId =
  | 'all'
  | 'majesty'
  | 'sunrise'
  | 'clouds'
  | 'routes'
  | 'summit'
  | 'nature'
  | 'night';

export interface GalleryPhoto {
  id: string;
  src: string;
  primaryCategory: Exclude<GalleryCategoryId, 'all'>;
  categories: Exclude<GalleryCategoryId, 'all'>[];
  aspect: 'wide' | 'tall' | 'square';
  title: Record<Language, string>;
  caption: Record<Language, string>;
  location: Record<Language, string>;
}

export interface ContactInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInput, string>>;
}

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: GalleryCategoryId
): GalleryPhoto[] {
  if (category === 'all') {
    return photos;
  }
  return photos.filter(
    (photo) =>
      photo.primaryCategory === category || photo.categories.includes(category)
  );
}

export function stepLightboxIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return -1;
  if (currentIndex < 0 || currentIndex >= total) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

export function formatMediaTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function buildGoogleMapsDirectionsUrl(
  lat: number,
  lng: number,
  label?: string
): string {
  const destination = `${lat.toFixed(4)},${lng.toFixed(4)}`;
  const queryParam = label
    ? `&destination=${encodeURIComponent(destination)}`
    : `&destination=${destination}`;
  return `https://www.google.com/maps/dir/?api=1${queryParam}`;
}

export function buildOpenStreetMapUrl(lat: number, lng: number, zoom = 14): string {
  const latStr = lat.toFixed(4);
  const lngStr = lng.toFixed(4);
  return `https://www.openstreetmap.org/?mlat=${latStr}&mlon=${lngStr}#map=${zoom}/${latStr}/${lngStr}`;
}

export function validateContactInput(
  input: ContactInput,
  lang: Language
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name =
      lang === 'si'
        ? 'කරුණාකර ඔබේ නම ඇතුළත් කරන්න.'
        : 'Please enter your name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email =
      lang === 'si'
        ? 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.'
        : 'Please enter a valid email address.';
  }

  if (input.message.trim().length < 10) {
    errors.message =
      lang === 'si'
        ? 'කරුණාකර අවම වශයෙන් අකුරු 10ක පණිවිඩයක් ලියන්න.'
        : 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function resolveActiveSection(
  sectionOffsets: Array<{ id: string; top: number }>,
  scrollY: number,
  headerOffset = 140
): string {
  if (sectionOffsets.length === 0) return 'home';
  const cursor = scrollY + headerOffset;
  let active = sectionOffsets[0].id;
  for (const section of sectionOffsets) {
    if (section.top <= cursor) {
      active = section.id;
    }
  }
  return active;
}
