// ============================================================
// GeoGuess — Mapillary API Service
// Finds nearby street-level imagery via Mapillary Graph API
// ============================================================

const MAPILLARY_API_BASE = 'https://graph.mapillary.com';

export interface MapillaryImage {
  id: string;
  geometry: {
    type: string;
    coordinates: [number, number]; // [lng, lat]
  };
  compass_angle: number;
}

/**
 * Search for a Mapillary image near the given coordinates.
 * Returns the closest image, or null if none found within the radius.
 */
export async function findNearbyImage(
  lat: number,
  lng: number,
  token: string,
  radiusMeters: number = 500,
): Promise<MapillaryImage | null> {
  try {
    const url = new URL(`${MAPILLARY_API_BASE}/images`);
    url.searchParams.set('access_token', token);
    url.searchParams.set('fields', 'id,geometry,compass_angle');
    url.searchParams.set('closeto', `${lng},${lat}`);
    url.searchParams.set('radius', String(radiusMeters));
    url.searchParams.set('limit', '1');

    const res = await fetch(url.toString());
    if (!res.ok) return null;

    const data = await res.json();
    if (data.data && data.data.length > 0) {
      return data.data[0] as MapillaryImage;
    }
    return null;
  } catch {
    return null;
  }
}

/** Retrieve the Mapillary access token from environment variables. */
export function getMapillaryToken(): string | null {
  if (typeof window === 'undefined') return null;
  return process.env.NEXT_PUBLIC_MAPILLARY_TOKEN || null;
}
