// ============================================================
// GeoGuess — Curated Location Database
// 120 hand-picked locations across 6 continents with coords
// on actual roads/streets in cities with Mapillary coverage
// ============================================================

import { GameLocation } from '@/types/game';

export const CURATED_LOCATIONS: GameLocation[] = [
  // ── EUROPE ────────────────────────────────────────────────
  { id: 'loc_001', lat: 48.8566, lng: 2.3522, heading: 180, countryCode: 'FR', country: 'France', city: 'Paris' },
  { id: 'loc_002', lat: 48.8738, lng: 2.2950, heading: 45, countryCode: 'FR', country: 'France', city: 'Paris' },
  { id: 'loc_003', lat: 51.5074, lng: -0.1278, heading: 90, countryCode: 'GB', country: 'United Kingdom', city: 'London' },
  { id: 'loc_004', lat: 51.5014, lng: -0.1419, heading: 270, countryCode: 'GB', country: 'United Kingdom', city: 'London' },
  { id: 'loc_005', lat: 52.5200, lng: 13.4050, heading: 120, countryCode: 'DE', country: 'Germany', city: 'Berlin' },
  { id: 'loc_006', lat: 48.1351, lng: 11.5820, heading: 200, countryCode: 'DE', country: 'Germany', city: 'Munich' },
  { id: 'loc_007', lat: 41.9028, lng: 12.4964, heading: 310, countryCode: 'IT', country: 'Italy', city: 'Rome' },
  { id: 'loc_008', lat: 45.4642, lng: 9.1900, heading: 60, countryCode: 'IT', country: 'Italy', city: 'Milan' },
  { id: 'loc_009', lat: 40.4168, lng: -3.7038, heading: 150, countryCode: 'ES', country: 'Spain', city: 'Madrid' },
  { id: 'loc_010', lat: 41.3851, lng: 2.1734, heading: 230, countryCode: 'ES', country: 'Spain', city: 'Barcelona' },
  { id: 'loc_011', lat: 52.3676, lng: 4.9041, heading: 80, countryCode: 'NL', country: 'Netherlands', city: 'Amsterdam' },
  { id: 'loc_012', lat: 52.0907, lng: 5.1214, heading: 340, countryCode: 'NL', country: 'Netherlands', city: 'Utrecht' },
  { id: 'loc_013', lat: 59.3293, lng: 18.0686, heading: 190, countryCode: 'SE', country: 'Sweden', city: 'Stockholm' },
  { id: 'loc_014', lat: 57.7089, lng: 11.9746, heading: 100, countryCode: 'SE', country: 'Sweden', city: 'Gothenburg' },
  { id: 'loc_015', lat: 50.0755, lng: 14.4378, heading: 260, countryCode: 'CZ', country: 'Czech Republic', city: 'Prague' },
  { id: 'loc_016', lat: 48.2082, lng: 16.3738, heading: 30, countryCode: 'AT', country: 'Austria', city: 'Vienna' },
  { id: 'loc_017', lat: 47.3769, lng: 8.5417, heading: 140, countryCode: 'CH', country: 'Switzerland', city: 'Zurich' },
  { id: 'loc_018', lat: 46.2044, lng: 6.1432, heading: 310, countryCode: 'CH', country: 'Switzerland', city: 'Geneva' },
  { id: 'loc_019', lat: 55.6761, lng: 12.5683, heading: 220, countryCode: 'DK', country: 'Denmark', city: 'Copenhagen' },
  { id: 'loc_020', lat: 60.1699, lng: 24.9384, heading: 70, countryCode: 'FI', country: 'Finland', city: 'Helsinki' },
  { id: 'loc_021', lat: 59.9139, lng: 10.7522, heading: 180, countryCode: 'NO', country: 'Norway', city: 'Oslo' },
  { id: 'loc_022', lat: 60.3913, lng: 5.3221, heading: 90, countryCode: 'NO', country: 'Norway', city: 'Bergen' },
  { id: 'loc_023', lat: 38.7223, lng: -9.1393, heading: 240, countryCode: 'PT', country: 'Portugal', city: 'Lisbon' },
  { id: 'loc_024', lat: 41.1579, lng: -8.6291, heading: 160, countryCode: 'PT', country: 'Portugal', city: 'Porto' },
  { id: 'loc_025', lat: 53.3498, lng: -6.2603, heading: 330, countryCode: 'IE', country: 'Ireland', city: 'Dublin' },
  { id: 'loc_026', lat: 50.8503, lng: 4.3517, heading: 50, countryCode: 'BE', country: 'Belgium', city: 'Brussels' },
  { id: 'loc_027', lat: 52.2297, lng: 21.0122, heading: 280, countryCode: 'PL', country: 'Poland', city: 'Warsaw' },
  { id: 'loc_028', lat: 50.0647, lng: 19.9450, heading: 120, countryCode: 'PL', country: 'Poland', city: 'Kraków' },
  { id: 'loc_029', lat: 47.4979, lng: 19.0402, heading: 200, countryCode: 'HU', country: 'Hungary', city: 'Budapest' },
  { id: 'loc_030', lat: 44.4268, lng: 26.1025, heading: 350, countryCode: 'RO', country: 'Romania', city: 'Bucharest' },
  { id: 'loc_031', lat: 37.9838, lng: 23.7275, heading: 110, countryCode: 'GR', country: 'Greece', city: 'Athens' },
  { id: 'loc_032', lat: 42.6977, lng: 23.3219, heading: 270, countryCode: 'BG', country: 'Bulgaria', city: 'Sofia' },
  { id: 'loc_033', lat: 44.7866, lng: 20.4489, heading: 40, countryCode: 'RS', country: 'Serbia', city: 'Belgrade' },
  { id: 'loc_034', lat: 43.8563, lng: 18.4131, heading: 190, countryCode: 'BA', country: 'Bosnia', city: 'Sarajevo' },
  { id: 'loc_035', lat: 45.8150, lng: 15.9819, heading: 310, countryCode: 'HR', country: 'Croatia', city: 'Zagreb' },

  // ── NORTH AMERICA ─────────────────────────────────────────
  { id: 'loc_036', lat: 40.7128, lng: -74.0060, heading: 0, countryCode: 'US', country: 'United States', city: 'New York' },
  { id: 'loc_037', lat: 40.7580, lng: -73.9855, heading: 180, countryCode: 'US', country: 'United States', city: 'New York' },
  { id: 'loc_038', lat: 34.0522, lng: -118.2437, heading: 90, countryCode: 'US', country: 'United States', city: 'Los Angeles' },
  { id: 'loc_039', lat: 37.7749, lng: -122.4194, heading: 270, countryCode: 'US', country: 'United States', city: 'San Francisco' },
  { id: 'loc_040', lat: 41.8781, lng: -87.6298, heading: 150, countryCode: 'US', country: 'United States', city: 'Chicago' },
  { id: 'loc_041', lat: 29.7604, lng: -95.3698, heading: 200, countryCode: 'US', country: 'United States', city: 'Houston' },
  { id: 'loc_042', lat: 47.6062, lng: -122.3321, heading: 45, countryCode: 'US', country: 'United States', city: 'Seattle' },
  { id: 'loc_043', lat: 25.7617, lng: -80.1918, heading: 120, countryCode: 'US', country: 'United States', city: 'Miami' },
  { id: 'loc_044', lat: 38.9072, lng: -77.0369, heading: 300, countryCode: 'US', country: 'United States', city: 'Washington DC' },
  { id: 'loc_045', lat: 42.3601, lng: -71.0589, heading: 210, countryCode: 'US', country: 'United States', city: 'Boston' },
  { id: 'loc_046', lat: 39.7392, lng: -104.9903, heading: 60, countryCode: 'US', country: 'United States', city: 'Denver' },
  { id: 'loc_047', lat: 36.1627, lng: -86.7816, heading: 340, countryCode: 'US', country: 'United States', city: 'Nashville' },
  { id: 'loc_048', lat: 45.5152, lng: -122.6784, heading: 130, countryCode: 'US', country: 'United States', city: 'Portland' },
  { id: 'loc_049', lat: 43.6532, lng: -79.3832, heading: 80, countryCode: 'CA', country: 'Canada', city: 'Toronto' },
  { id: 'loc_050', lat: 49.2827, lng: -123.1207, heading: 250, countryCode: 'CA', country: 'Canada', city: 'Vancouver' },
  { id: 'loc_051', lat: 45.5017, lng: -73.5673, heading: 170, countryCode: 'CA', country: 'Canada', city: 'Montreal' },
  { id: 'loc_052', lat: 51.0447, lng: -114.0719, heading: 290, countryCode: 'CA', country: 'Canada', city: 'Calgary' },
  { id: 'loc_053', lat: 19.4326, lng: -99.1332, heading: 40, countryCode: 'MX', country: 'Mexico', city: 'Mexico City' },
  { id: 'loc_054', lat: 20.6597, lng: -103.3496, heading: 220, countryCode: 'MX', country: 'Mexico', city: 'Guadalajara' },

  // ── SOUTH AMERICA ─────────────────────────────────────────
  { id: 'loc_055', lat: -34.6037, lng: -58.3816, heading: 100, countryCode: 'AR', country: 'Argentina', city: 'Buenos Aires' },
  { id: 'loc_056', lat: -31.4201, lng: -64.1888, heading: 320, countryCode: 'AR', country: 'Argentina', city: 'Córdoba' },
  { id: 'loc_057', lat: -23.5505, lng: -46.6333, heading: 180, countryCode: 'BR', country: 'Brazil', city: 'São Paulo' },
  { id: 'loc_058', lat: -22.9068, lng: -43.1729, heading: 50, countryCode: 'BR', country: 'Brazil', city: 'Rio de Janeiro' },
  { id: 'loc_059', lat: -15.7975, lng: -47.8919, heading: 240, countryCode: 'BR', country: 'Brazil', city: 'Brasília' },
  { id: 'loc_060', lat: 4.7110, lng: -74.0721, heading: 160, countryCode: 'CO', country: 'Colombia', city: 'Bogotá' },
  { id: 'loc_061', lat: 6.2476, lng: -75.5658, heading: 10, countryCode: 'CO', country: 'Colombia', city: 'Medellín' },
  { id: 'loc_062', lat: -12.0464, lng: -77.0428, heading: 280, countryCode: 'PE', country: 'Peru', city: 'Lima' },
  { id: 'loc_063', lat: -33.4489, lng: -70.6693, heading: 130, countryCode: 'CL', country: 'Chile', city: 'Santiago' },
  { id: 'loc_064', lat: -0.1807, lng: -78.4678, heading: 350, countryCode: 'EC', country: 'Ecuador', city: 'Quito' },
  { id: 'loc_065', lat: -34.9011, lng: -56.1645, heading: 70, countryCode: 'UY', country: 'Uruguay', city: 'Montevideo' },
  { id: 'loc_066', lat: -25.2637, lng: -57.5759, heading: 200, countryCode: 'PY', country: 'Paraguay', city: 'Asunción' },

  // ── ASIA ──────────────────────────────────────────────────
  { id: 'loc_067', lat: 35.6762, lng: 139.6503, heading: 90, countryCode: 'JP', country: 'Japan', city: 'Tokyo' },
  { id: 'loc_068', lat: 35.0116, lng: 135.7681, heading: 250, countryCode: 'JP', country: 'Japan', city: 'Kyoto' },
  { id: 'loc_069', lat: 34.6937, lng: 135.5023, heading: 150, countryCode: 'JP', country: 'Japan', city: 'Osaka' },
  { id: 'loc_070', lat: 37.5665, lng: 126.9780, heading: 30, countryCode: 'KR', country: 'South Korea', city: 'Seoul' },
  { id: 'loc_071', lat: 35.1796, lng: 129.0756, heading: 310, countryCode: 'KR', country: 'South Korea', city: 'Busan' },
  { id: 'loc_072', lat: 13.7563, lng: 100.5018, heading: 180, countryCode: 'TH', country: 'Thailand', city: 'Bangkok' },
  { id: 'loc_073', lat: 18.7883, lng: 98.9853, heading: 60, countryCode: 'TH', country: 'Thailand', city: 'Chiang Mai' },
  { id: 'loc_074', lat: 1.3521, lng: 103.8198, heading: 240, countryCode: 'SG', country: 'Singapore', city: 'Singapore' },
  { id: 'loc_075', lat: 3.1390, lng: 101.6869, heading: 100, countryCode: 'MY', country: 'Malaysia', city: 'Kuala Lumpur' },
  { id: 'loc_076', lat: 14.5995, lng: 120.9842, heading: 340, countryCode: 'PH', country: 'Philippines', city: 'Manila' },
  { id: 'loc_077', lat: 21.0278, lng: 105.8342, heading: 210, countryCode: 'VN', country: 'Vietnam', city: 'Hanoi' },
  { id: 'loc_078', lat: 10.8231, lng: 106.6297, heading: 50, countryCode: 'VN', country: 'Vietnam', city: 'Ho Chi Minh City' },
  { id: 'loc_079', lat: -6.2088, lng: 106.8456, heading: 270, countryCode: 'ID', country: 'Indonesia', city: 'Jakarta' },
  { id: 'loc_080', lat: -8.3405, lng: 115.0920, heading: 130, countryCode: 'ID', country: 'Indonesia', city: 'Bali' },
  { id: 'loc_081', lat: 19.0760, lng: 72.8777, heading: 170, countryCode: 'IN', country: 'India', city: 'Mumbai' },
  { id: 'loc_082', lat: 28.6139, lng: 77.2090, heading: 10, countryCode: 'IN', country: 'India', city: 'New Delhi' },
  { id: 'loc_083', lat: 12.9716, lng: 77.5946, heading: 290, countryCode: 'IN', country: 'India', city: 'Bangalore' },
  { id: 'loc_084', lat: 25.2048, lng: 55.2708, heading: 80, countryCode: 'AE', country: 'UAE', city: 'Dubai' },
  { id: 'loc_085', lat: 41.0082, lng: 28.9784, heading: 220, countryCode: 'TR', country: 'Turkey', city: 'Istanbul' },
  { id: 'loc_086', lat: 39.9334, lng: 32.8597, heading: 150, countryCode: 'TR', country: 'Turkey', city: 'Ankara' },
  { id: 'loc_087', lat: 31.7683, lng: 35.2137, heading: 350, countryCode: 'IL', country: 'Israel', city: 'Jerusalem' },
  { id: 'loc_088', lat: 32.0853, lng: 34.7818, heading: 120, countryCode: 'IL', country: 'Israel', city: 'Tel Aviv' },
  { id: 'loc_089', lat: 25.2854, lng: 51.5310, heading: 260, countryCode: 'QA', country: 'Qatar', city: 'Doha' },

  // ── OCEANIA ───────────────────────────────────────────────
  { id: 'loc_090', lat: -33.8688, lng: 151.2093, heading: 40, countryCode: 'AU', country: 'Australia', city: 'Sydney' },
  { id: 'loc_091', lat: -37.8136, lng: 144.9631, heading: 180, countryCode: 'AU', country: 'Australia', city: 'Melbourne' },
  { id: 'loc_092', lat: -27.4698, lng: 153.0251, heading: 310, countryCode: 'AU', country: 'Australia', city: 'Brisbane' },
  { id: 'loc_093', lat: -31.9505, lng: 115.8605, heading: 60, countryCode: 'AU', country: 'Australia', city: 'Perth' },
  { id: 'loc_094', lat: -36.8485, lng: 174.7633, heading: 200, countryCode: 'NZ', country: 'New Zealand', city: 'Auckland' },
  { id: 'loc_095', lat: -41.2865, lng: 174.7762, heading: 120, countryCode: 'NZ', country: 'New Zealand', city: 'Wellington' },

  // ── AFRICA ────────────────────────────────────────────────
  { id: 'loc_096', lat: -33.9249, lng: 18.4241, heading: 340, countryCode: 'ZA', country: 'South Africa', city: 'Cape Town' },
  { id: 'loc_097', lat: -26.2041, lng: 28.0473, heading: 150, countryCode: 'ZA', country: 'South Africa', city: 'Johannesburg' },
  { id: 'loc_098', lat: -1.2921, lng: 36.8219, heading: 80, countryCode: 'KE', country: 'Kenya', city: 'Nairobi' },
  { id: 'loc_099', lat: 6.5244, lng: 3.3792, heading: 260, countryCode: 'NG', country: 'Nigeria', city: 'Lagos' },
  { id: 'loc_100', lat: 5.6037, lng: -0.1870, heading: 170, countryCode: 'GH', country: 'Ghana', city: 'Accra' },
  { id: 'loc_101', lat: 33.5731, lng: -7.5898, heading: 30, countryCode: 'MA', country: 'Morocco', city: 'Casablanca' },
  { id: 'loc_102', lat: 36.8065, lng: 10.1815, heading: 210, countryCode: 'TN', country: 'Tunisia', city: 'Tunis' },
  { id: 'loc_103', lat: 30.0444, lng: 31.2357, heading: 100, countryCode: 'EG', country: 'Egypt', city: 'Cairo' },
  { id: 'loc_104', lat: 14.6928, lng: -17.4467, heading: 280, countryCode: 'SN', country: 'Senegal', city: 'Dakar' },
  { id: 'loc_105', lat: -4.4419, lng: 15.2663, heading: 50, countryCode: 'CG', country: 'Congo', city: 'Brazzaville' },

  // ── MORE DIVERSE LOCATIONS ────────────────────────────────
  { id: 'loc_106', lat: 64.1466, lng: -21.9426, heading: 180, countryCode: 'IS', country: 'Iceland', city: 'Reykjavik' },
  { id: 'loc_107', lat: 56.9496, lng: 24.1052, heading: 90, countryCode: 'LV', country: 'Latvia', city: 'Riga' },
  { id: 'loc_108', lat: 54.6872, lng: 25.2797, heading: 300, countryCode: 'LT', country: 'Lithuania', city: 'Vilnius' },
  { id: 'loc_109', lat: 59.4370, lng: 24.7536, heading: 160, countryCode: 'EE', country: 'Estonia', city: 'Tallinn' },
  { id: 'loc_110', lat: 46.0569, lng: 14.5058, heading: 230, countryCode: 'SI', country: 'Slovenia', city: 'Ljubljana' },
  { id: 'loc_111', lat: 42.4304, lng: 19.2594, heading: 70, countryCode: 'ME', country: 'Montenegro', city: 'Podgorica' },
  { id: 'loc_112', lat: 41.3275, lng: 19.8187, heading: 340, countryCode: 'AL', country: 'Albania', city: 'Tirana' },
  { id: 'loc_113', lat: 43.2965, lng: 5.3698, heading: 110, countryCode: 'FR', country: 'France', city: 'Marseille' },
  { id: 'loc_114', lat: 45.7640, lng: 4.8357, heading: 250, countryCode: 'FR', country: 'France', city: 'Lyon' },
  { id: 'loc_115', lat: 53.4808, lng: -2.2426, heading: 20, countryCode: 'GB', country: 'United Kingdom', city: 'Manchester' },
  { id: 'loc_116', lat: 55.9533, lng: -3.1883, heading: 190, countryCode: 'GB', country: 'United Kingdom', city: 'Edinburgh' },
  { id: 'loc_117', lat: 40.6501, lng: -73.9496, heading: 80, countryCode: 'US', country: 'United States', city: 'Brooklyn' },
  { id: 'loc_118', lat: 33.4484, lng: -112.0740, heading: 260, countryCode: 'US', country: 'United States', city: 'Phoenix' },
  { id: 'loc_119', lat: 30.2672, lng: -97.7431, heading: 140, countryCode: 'US', country: 'United States', city: 'Austin' },
  { id: 'loc_120', lat: 32.7157, lng: -117.1611, heading: 350, countryCode: 'US', country: 'United States', city: 'San Diego' },
];

/**
 * Select `count` random locations from the curated pool.
 * Uses Fisher-Yates shuffle for uniform distribution.
 */
export function getRandomLocations(count: number = 5): GameLocation[] {
  const pool = [...CURATED_LOCATIONS];

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(count, pool.length));
}
