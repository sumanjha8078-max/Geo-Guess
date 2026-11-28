// ============================================================
// GeoGuess — Scoring Engine
// Haversine great-circle distance + exponential decay scoring
// ============================================================

import { Coordinates } from '@/types/game';

const EARTH_RADIUS_METERS = 6_371_008;

/**
 * Compute the great-circle distance between two points using
 * the Haversine formula.
 * @returns distance in **meters**
 */
export function haversineDistance(p1: Coordinates, p2: Coordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const dLat = toRad(p2.lat - p1.lat);
  const dLng = toRad(p2.lng - p1.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(p1.lat)) *
      Math.cos(toRad(p2.lat)) *
      Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_METERS * c;
}

/**
 * Calculate GeoGuess score using exponential decay.
 *
 *   Score(d) = 5000 × e^(-10 × d / D)
 *
 * Where:
 *   d = distance error in meters
 *   D = map scale (14,916,862 m for the World map)
 *
 * Guesses within a small threshold get a perfect 5,000.
 */
export function calculateScore(
  distanceMeters: number,
  mapScale: number = 14_916_862,
): number {
  // Perfect-score threshold: 1/100,000th of map scale, minimum 25 m
  const threshold = Math.max(25, mapScale / 100_000);

  if (distanceMeters <= threshold) return 5000;

  const raw = 5000 * Math.exp(-10 * (distanceMeters / mapScale));
  const score = Math.round(raw);
  return Math.max(0, Math.min(5000, score));
}

/** Human-readable distance string */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)} m`;
  if (meters < 100_000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.round(meters / 1000).toLocaleString()} km`;
}

/** Format seconds into MM:SS */
export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
