/**
 * The Western Himalaya, west to east. Songs are placed in a region by
 * reading their region, district and language fields.
 */

export type RegionKey = 'kashmir' | 'himachal' | 'garhwal' | 'kumaon';

export interface Region {
  key: RegionKey;
  name: string;
  area: string;
  languages: string;
}

export const REGIONS: Region[] = [
  { key: 'kashmir', name: 'Kashmir', area: 'Jammu & Kashmir', languages: 'Kashmiri · Dogri · Pahari · Gojri' },
  { key: 'himachal', name: 'Himachal', area: 'Chamba to Kinnaur', languages: 'Kangri · Mandeali · Kullui · Kinnauri' },
  { key: 'garhwal', name: 'Garhwal', area: 'Uttarakhand', languages: 'Garhwali · Jaunpuri · Jaunsari · Rawalti' },
  { key: 'kumaon', name: 'Kumaon', area: 'Uttarakhand', languages: 'Kumaoni' },
];

interface Placeable {
  region?: string | null;
  district?: string | null;
  language?: string | null;
}

export function regionOf(song: Placeable): RegionKey | null {
  const t = `${song.region ?? ''} ${song.district ?? ''} ${song.language ?? ''}`.toLowerCase();
  if (/kashmir|jammu|dogri|srinagar|kishtwar|doda|poonch|rajouri|anantnag|baramulla|kupwara|gojri/.test(t)) return 'kashmir';
  if (/himachal|kangra|kullu|kullui|kullvi|chamba|kinnaur|mandi|mandeali|shimla|sirmaur|lahaul|spiti|bilaspur|hamirpur|solan|gaddi/.test(t)) return 'himachal';
  if (/kumaon|kumaoni|almora|nainital|pithoragarh|bageshwar|champawat/.test(t)) return 'kumaon';
  if (/garhwal|garhwali|tehri|pauri|chamoli|rudraprayag|uttarkashi|dehradun|jaunpur|jaunpuri|jaunsar|jaunsari|rawain|rawalti/.test(t)) return 'garhwal';
  return null;
}

/** Language of the original lyrics: what the admin set, else a guess from the region. */
export function languageOf(song: Placeable): string {
  if (song.language && song.language.trim()) return song.language.trim();
  const r = (song.region ?? '').toLowerCase();
  if (r.includes('jaunpur')) return 'Jaunpuri Garhwali';
  if (r.includes('garhwal')) return 'Garhwali';
  if (r.includes('kumaon')) return 'Kumaoni';
  if (r.includes('jaunsar')) return 'Jaunsari';
  if (r.includes('kashmir')) return 'Kashmiri';
  if (r.includes('himachal')) return 'Pahari';
  return 'Pahari';
}

export function countByRegion(songs: Placeable[]): Record<RegionKey, number> {
  const counts: Record<RegionKey, number> = { kashmir: 0, himachal: 0, garhwal: 0, kumaon: 0 };
  for (const s of songs) {
    const k = regionOf(s);
    if (k) counts[k] += 1;
  }
  return counts;
}
