// ============================================================
// GeoGuess — Shared Map Configuration & Pin Icon Helpers
// Pure tile constants + Leaflet DivIcon factory
// ============================================================

import type LType from 'leaflet';

export const CARTO_DARK_TILE_URL =
  'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

export const ESRI_SATELLITE_TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

/**
 * Create a circular pin marker centered accurately via iconAnchor.
 * Accepts the dynamically/client-imported Leaflet namespace to stay SSR-safe.
 */
export function createPinIcon(
  L: typeof LType,
  variant: 'guess' | 'actual',
  label?: string | number,
): LType.DivIcon {
  const bg = variant === 'guess' ? '#6cb928' : '#e94560';
  const size = label !== undefined ? 24 : 20;
  const anchor = size / 2;

  return new L.DivIcon({
    className: '',
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${bg};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 10px rgba(0,0,0,0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
    ">${label !== undefined ? label : ''}</div>`,
    iconSize: [size, size],
    iconAnchor: [anchor, anchor],
  });
}
