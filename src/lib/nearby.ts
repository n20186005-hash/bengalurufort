import pins from '../data/place-maps.json';
import places from '../data/nearby.json';

export { places };
export type Place = (typeof places)[number];
export type Language = 'en' | 'kn';
export const nearbyRoot = (lang: Language) => lang === 'en' ? '/en/nearby/' : '/nearby/';
export const placeHref = (lang: Language, place: Place) => nearbyRoot(lang) + place.slug + '/';
interface MapPin {
  query: string;
  id?: string;
  cid?: string;
  reviewQuery?: string;
  reviewId?: string;
}

function mapsUrl(query: string, id?: string, directions = false) {
  const key = directions ? 'destination' : 'query';
  const url = new URL(directions ? 'https://www.google.com/maps/dir/' : 'https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set(key, query);
  if (id) url.searchParams.set(key + '_place_id', id);
  return url.href;
}

export function placeMaps(place: Place) {
  const pin: MapPin = pins[place.slug as keyof typeof pins];
  if (!pin) throw new Error('Missing map for ' + place.slug);
  const map = pin.cid ? 'https://www.google.com/maps?cid=' + pin.cid : mapsUrl(pin.query, pin.id);
  return {
    map,
    directions: mapsUrl(pin.query, pin.id, true),
    reviews: pin.reviewQuery ? mapsUrl(pin.reviewQuery, pin.reviewId) : map,
  };
}

export const groups = [
  { en: 'Old city and Lalbagh', kn: 'ಹಳೆಯ ನಗರ ಮತ್ತು ಲಾಲ್‌ಬಾಗ್', start: 0, end: 4 },
  { en: 'Cubbon Park, museums and civic landmarks', kn: 'ಕಬ್ಬನ್ ಪಾರ್ಕ್, ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳು ಮತ್ತು ಆಡಳಿತ ಕಟ್ಟಡಗಳು', start: 4, end: 16 },
  { en: 'Shivajinagar and Ulsoor', kn: 'ಶಿವಾಜಿನಗರ ಮತ್ತು ಹಲಸೂರು', start: 16, end: 20 },
  { en: 'Basavanagudi and Gavipuram', kn: 'ಬಸವನಗುಡಿ ಮತ್ತು ಗವಿಪುರ', start: 20, end: 24 },
  { en: 'Gandhi Nagar, Malleshwaram and Rajajinagar', kn: 'ಗಾಂಧಿನಗರ, ಮಲ್ಲೇಶ್ವರ ಮತ್ತು ರಾಜಾಜಿನಗರ', start: 24, end: 29 },
  { en: 'Central Library', kn: 'ಕೇಂದ್ರ ಗ್ರಂಥಾಲಯ', start: 29, end: 30 },
  { en: 'South Bengaluru', kn: 'ದಕ್ಷಿಣ ಬೆಂಗಳೂರು', start: 30, end: 33 },
  { en: 'Cantonment and Shivajinagar', kn: 'ಕಂಟೋನ್ಮೆಂಟ್ ಮತ್ತು ಶಿವಾಜಿನಗರ', start: 33, end: 35 },
  { en: 'Fraser Town and Cleveland Town', kn: 'ಫ್ರೇಸರ್ ಟೌನ್ ಮತ್ತು ಕ್ಲೀವ್‌ಲ್ಯಾಂಡ್ ಟೌನ್', start: 35, end: 38 },
  { en: 'Richards Town and Cooke Town', kn: 'ರಿಚರ್ಡ್ಸ್ ಟೌನ್ ಮತ್ತು ಕುಕ್ ಟೌನ್', start: 38, end: 41 },
];
