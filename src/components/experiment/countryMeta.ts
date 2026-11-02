// Lookup for globe tooltip: primary language + representative IANA timezone,
// keyed by ISO-A2. Not exhaustive — unknown countries render name + flag only.

export type CountryMeta = { lang: string; tz: string }

// One iconic character per language, used by the globe tooltip.
export const NATIVE_CHARS: Record<string, string> = {
  Spanish: 'Ñ', French: 'É', German: 'ß', Italian: 'À', Portuguese: 'ã',
  English: 'A', Dutch: 'ij', Swedish: 'Å', Norwegian: 'Ø', Danish: 'Æ',
  Finnish: 'Ä', Polish: 'Ł', Czech: 'Č', Hungarian: 'Ö', Romanian: 'Ă',
  Bulgarian: 'Б', Greek: 'Ω', Ukrainian: 'Ї', Russian: 'Я', Turkish: 'Ş',
  Icelandic: 'Þ', Croatian: 'Č', Serbian: 'Š',
  Japanese: 'あ', Mandarin: '你', Korean: '가',
  Hindi: 'अ', Urdu: 'ا', Bengali: 'অ', Thai: 'ก', Vietnamese: 'Ô',
  Indonesian: 'A', Malay: 'A', Filipino: 'A',
  Burmese: 'က', Khmer: 'ក', Lao: 'ກ', Sinhala: 'අ', Nepali: 'क',
  Mongolian: 'А', Kazakh: 'Қ', Uzbek: 'Oʻ', Pashto: 'پ',
  Persian: 'ف', Arabic: 'ع', Hebrew: 'ש',
  Swahili: 'A', Amharic: 'ሀ',
}

export const COUNTRY_META: Record<string, CountryMeta> = {
  // Europe
  ES: { lang: 'Spanish',    tz: 'Europe/Madrid' },
  FR: { lang: 'French',     tz: 'Europe/Paris' },
  DE: { lang: 'German',     tz: 'Europe/Berlin' },
  IT: { lang: 'Italian',    tz: 'Europe/Rome' },
  PT: { lang: 'Portuguese', tz: 'Europe/Lisbon' },
  GB: { lang: 'English',    tz: 'Europe/London' },
  IE: { lang: 'English',    tz: 'Europe/Dublin' },
  NL: { lang: 'Dutch',      tz: 'Europe/Amsterdam' },
  BE: { lang: 'Dutch',      tz: 'Europe/Brussels' },
  CH: { lang: 'German',     tz: 'Europe/Zurich' },
  AT: { lang: 'German',     tz: 'Europe/Vienna' },
  SE: { lang: 'Swedish',    tz: 'Europe/Stockholm' },
  NO: { lang: 'Norwegian',  tz: 'Europe/Oslo' },
  DK: { lang: 'Danish',     tz: 'Europe/Copenhagen' },
  FI: { lang: 'Finnish',    tz: 'Europe/Helsinki' },
  PL: { lang: 'Polish',     tz: 'Europe/Warsaw' },
  CZ: { lang: 'Czech',      tz: 'Europe/Prague' },
  HU: { lang: 'Hungarian',  tz: 'Europe/Budapest' },
  RO: { lang: 'Romanian',   tz: 'Europe/Bucharest' },
  BG: { lang: 'Bulgarian',  tz: 'Europe/Sofia' },
  GR: { lang: 'Greek',      tz: 'Europe/Athens' },
  UA: { lang: 'Ukrainian',  tz: 'Europe/Kyiv' },
  RU: { lang: 'Russian',    tz: 'Europe/Moscow' },
  TR: { lang: 'Turkish',    tz: 'Europe/Istanbul' },
  IS: { lang: 'Icelandic',  tz: 'Atlantic/Reykjavik' },
  HR: { lang: 'Croatian',   tz: 'Europe/Zagreb' },
  RS: { lang: 'Serbian',    tz: 'Europe/Belgrade' },

  // Asia
  JP: { lang: 'Japanese',   tz: 'Asia/Tokyo' },
  CN: { lang: 'Mandarin',   tz: 'Asia/Shanghai' },
  KR: { lang: 'Korean',     tz: 'Asia/Seoul' },
  KP: { lang: 'Korean',     tz: 'Asia/Pyongyang' },
  IN: { lang: 'Hindi',      tz: 'Asia/Kolkata' },
  PK: { lang: 'Urdu',       tz: 'Asia/Karachi' },
  BD: { lang: 'Bengali',    tz: 'Asia/Dhaka' },
  TH: { lang: 'Thai',       tz: 'Asia/Bangkok' },
  VN: { lang: 'Vietnamese', tz: 'Asia/Ho_Chi_Minh' },
  ID: { lang: 'Indonesian', tz: 'Asia/Jakarta' },
  MY: { lang: 'Malay',      tz: 'Asia/Kuala_Lumpur' },
  PH: { lang: 'Filipino',   tz: 'Asia/Manila' },
  SG: { lang: 'English',    tz: 'Asia/Singapore' },
  MM: { lang: 'Burmese',    tz: 'Asia/Yangon' },
  KH: { lang: 'Khmer',      tz: 'Asia/Phnom_Penh' },
  LA: { lang: 'Lao',        tz: 'Asia/Vientiane' },
  LK: { lang: 'Sinhala',    tz: 'Asia/Colombo' },
  NP: { lang: 'Nepali',     tz: 'Asia/Kathmandu' },
  MN: { lang: 'Mongolian',  tz: 'Asia/Ulaanbaatar' },
  KZ: { lang: 'Kazakh',     tz: 'Asia/Almaty' },
  UZ: { lang: 'Uzbek',      tz: 'Asia/Tashkent' },
  AF: { lang: 'Pashto',     tz: 'Asia/Kabul' },
  IR: { lang: 'Persian',    tz: 'Asia/Tehran' },
  IQ: { lang: 'Arabic',     tz: 'Asia/Baghdad' },
  SA: { lang: 'Arabic',     tz: 'Asia/Riyadh' },
  AE: { lang: 'Arabic',     tz: 'Asia/Dubai' },
  IL: { lang: 'Hebrew',     tz: 'Asia/Jerusalem' },
  JO: { lang: 'Arabic',     tz: 'Asia/Amman' },
  LB: { lang: 'Arabic',     tz: 'Asia/Beirut' },
  SY: { lang: 'Arabic',     tz: 'Asia/Damascus' },
  TW: { lang: 'Mandarin',   tz: 'Asia/Taipei' },

  // Africa
  EG: { lang: 'Arabic',     tz: 'Africa/Cairo' },
  MA: { lang: 'Arabic',     tz: 'Africa/Casablanca' },
  DZ: { lang: 'Arabic',     tz: 'Africa/Algiers' },
  TN: { lang: 'Arabic',     tz: 'Africa/Tunis' },
  LY: { lang: 'Arabic',     tz: 'Africa/Tripoli' },
  SD: { lang: 'Arabic',     tz: 'Africa/Khartoum' },
  NG: { lang: 'English',    tz: 'Africa/Lagos' },
  KE: { lang: 'Swahili',    tz: 'Africa/Nairobi' },
  ET: { lang: 'Amharic',    tz: 'Africa/Addis_Ababa' },
  ZA: { lang: 'English',    tz: 'Africa/Johannesburg' },
  GH: { lang: 'English',    tz: 'Africa/Accra' },
  SN: { lang: 'French',     tz: 'Africa/Dakar' },
  CI: { lang: 'French',     tz: 'Africa/Abidjan' },
  CM: { lang: 'French',     tz: 'Africa/Douala' },
  TZ: { lang: 'Swahili',    tz: 'Africa/Dar_es_Salaam' },
  UG: { lang: 'English',    tz: 'Africa/Kampala' },
  AO: { lang: 'Portuguese', tz: 'Africa/Luanda' },
  MZ: { lang: 'Portuguese', tz: 'Africa/Maputo' },

  // Americas
  US: { lang: 'English',    tz: 'America/New_York' },
  CA: { lang: 'English',    tz: 'America/Toronto' },
  MX: { lang: 'Spanish',    tz: 'America/Mexico_City' },
  BR: { lang: 'Portuguese', tz: 'America/Sao_Paulo' },
  AR: { lang: 'Spanish',    tz: 'America/Argentina/Buenos_Aires' },
  CL: { lang: 'Spanish',    tz: 'America/Santiago' },
  CO: { lang: 'Spanish',    tz: 'America/Bogota' },
  PE: { lang: 'Spanish',    tz: 'America/Lima' },
  VE: { lang: 'Spanish',    tz: 'America/Caracas' },
  EC: { lang: 'Spanish',    tz: 'America/Guayaquil' },
  BO: { lang: 'Spanish',    tz: 'America/La_Paz' },
  PY: { lang: 'Spanish',    tz: 'America/Asuncion' },
  UY: { lang: 'Spanish',    tz: 'America/Montevideo' },
  CU: { lang: 'Spanish',    tz: 'America/Havana' },
  GT: { lang: 'Spanish',    tz: 'America/Guatemala' },
  PA: { lang: 'Spanish',    tz: 'America/Panama' },
  CR: { lang: 'Spanish',    tz: 'America/Costa_Rica' },
  DO: { lang: 'Spanish',    tz: 'America/Santo_Domingo' },
  HT: { lang: 'French',     tz: 'America/Port-au-Prince' },
  JM: { lang: 'English',    tz: 'America/Jamaica' },

  // Oceania
  AU: { lang: 'English',    tz: 'Australia/Sydney' },
  NZ: { lang: 'English',    tz: 'Pacific/Auckland' },
  FJ: { lang: 'English',    tz: 'Pacific/Fiji' },
  PG: { lang: 'English',    tz: 'Pacific/Port_Moresby' },
}

// Convert an ISO-A2 country code into a flag emoji.
// Each regional-indicator symbol is 0x1F1E6 + letter offset from 'A'.
export function flagEmoji(code: string | undefined | null): string {
  if (!code || code.length !== 2 || code === '-9') return ''
  const A = 0x41, BASE = 0x1F1E6
  const chars = code.toUpperCase().split('')
  if (chars.some(c => c.charCodeAt(0) < A || c.charCodeAt(0) > A + 25)) return ''
  return String.fromCodePoint(BASE + (chars[0].charCodeAt(0) - A), BASE + (chars[1].charCodeAt(0) - A))
}

export function formatLocalTime(tz: string): string {
  try {
    return new Date().toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false })
  } catch { return '--:--' }
}

// e.g. "14:30 JST" — Intl returns abbreviations where it has them, falling back
// to "GMT+9". Either reads as the local timezone.
export function formatLocalTimeWithTz(tz: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'short',
    }).formatToParts(new Date())
    const h = parts.find(p => p.type === 'hour')?.value ?? '--'
    const m = parts.find(p => p.type === 'minute')?.value ?? '--'
    const z = parts.find(p => p.type === 'timeZoneName')?.value ?? ''
    return `${h}:${m}${z ? ' ' + z : ''}`
  } catch { return '--:--' }
}
