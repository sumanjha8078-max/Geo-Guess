'use client';

// ============================================================
// GeoGuess — Result Map
// Displays guess vs. actual location(s) with dashed lines
// Used by both RoundResult (1 round) and FinalResult (5 rounds)
// ============================================================

import { useEffect, useMemo } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Tooltip,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { RoundState } from '@/types/game';
import { formatDistance } from '@/lib/scoring';
import { CARTO_DARK_TILE_URL, createPinIcon } from '@/lib/mapConfig';

function FitBounds({ rounds }: { rounds: RoundState[] }) {
  const map = useMap();

  useEffect(() => {
    const points: [number, number][] = [];

    for (const round of rounds) {
      points.push([round.location.lat, round.location.lng]);
      if (round.guess) {
        points.push([round.guess.lat, round.guess.lng]);
      }
    }

    if (points.length === 1) {
      map.setView(points[0], 5);
    } else if (points.length > 1) {
      const bounds = L.latLngBounds(points);
      const maxZoom = rounds.length === 1 ? 12 : 5;
      map.fitBounds(bounds, { padding: [48, 48], maxZoom });
    }

    const timer = setTimeout(() => map.invalidateSize(), 100);
    return () => clearTimeout(timer);
  }, [map, rounds]);

  return null;
}

interface ResultMapProps {
  rounds: RoundState[];
  className?: string;
}

export default function ResultMap({ rounds, className = 'w-full h-full' }: ResultMapProps) {
  const showNumbers = rounds.length > 1;

  const icons = useMemo(
    () =>
      rounds.map((round) => ({
        roundNumber: round.roundNumber,
        actual: createPinIcon(
          L,
          'actual',
          showNumbers ? round.roundNumber : undefined,
        ),
        guess: createPinIcon(
          L,
          'guess',
          showNumbers ? round.roundNumber : undefined,
        ),
      })),
    [rounds, showNumbers],
  );

  return (
    <div className={`relative ${className}`}>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={1}
        maxZoom={18}
        style={{ width: '100%', height: '100%' }}
        attributionControl={false}
        className="!bg-[#1a1a2e]"
      >
        <TileLayer url={CARTO_DARK_TILE_URL} />
        <FitBounds rounds={rounds} />

        {rounds.map((round, idx) => {
          const actualPos: [number, number] = [
            round.location.lat,
            round.location.lng,
          ];
          const guessPos: [number, number] | null = round.guess
            ? [round.guess.lat, round.guess.lng]
            : null;
          const locationLabel = round.location.city
            ? `${round.location.city}, ${round.location.country}`
            : round.location.country;

          return (
            <div key={round.roundNumber}>
              {guessPos && (
                <Polyline
                  positions={[guessPos, actualPos]}
                  pathOptions={{
                    color: '#ffffff',
                    opacity: 0.65,
                    weight: 2,
                    dashArray: '6 6',
                  }}
                />
              )}

              {guessPos && (
                <Marker position={guessPos} icon={icons[idx].guess}>
                  <Tooltip direction="top" offset={[0, -10]}>
                    {showNumbers ? `R${round.roundNumber} Guess` : 'Your Guess'}
                    {round.distance !== null
                      ? ` (${formatDistance(round.distance)})`
                      : ''}
                  </Tooltip>
                </Marker>
              )}

              <Marker position={actualPos} icon={icons[idx].actual}>
                <Tooltip direction="top" offset={[0, -10]}>
                  {showNumbers
                    ? `R${round.roundNumber}: ${locationLabel}`
                    : locationLabel}
                </Tooltip>
              </Marker>
            </div>
          );
        })}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 z-[500] flex items-center gap-3 bg-black/75 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10 text-xs text-white/70 pointer-events-none">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6cb928] border border-white inline-block" />
          Guess
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e94560] border border-white inline-block" />
          Actual
        </span>
      </div>
    </div>
  );
}
