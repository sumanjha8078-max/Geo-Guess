'use client';

// ============================================================
// GeoGuess — Interactive Guess Map
// Collapsible mini-map overlay for placing guess pins
// Uses react-leaflet with CARTO dark tiles
// ============================================================

import { useCallback, useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Coordinates } from '@/types/game';
import { CARTO_DARK_TILE_URL, createPinIcon } from '@/lib/mapConfig';

// ── Click handler sub-component ────────────────────────────
function MapClickHandler({
  onMapClick,
}: {
  onMapClick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click: (e) => onMapClick(e.latlng.lat, e.latlng.lng),
  });
  return null;
}

// ── Resize observer / invalidator for expand/collapse ──────
function MapSizeInvalidator({ expanded }: { expanded: boolean }) {
  const map = useMap();

  useEffect(() => {
    const raf = requestAnimationFrame(() => map.invalidateSize());
    const timer = setTimeout(() => map.invalidateSize(), 320);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [expanded, map]);

  return null;
}

// ── Props ──────────────────────────────────────────────────
interface GuessMapProps {
  onGuess: (coords: Coordinates) => void;
  onSubmit: () => void;
  guess: Coordinates | null;
  disabled?: boolean;
}

export default function GuessMap({
  onGuess,
  onSubmit,
  guess,
  disabled,
}: GuessMapProps) {
  const [expanded, setExpanded] = useState(false);
  const guessIcon = useMemo(() => createPinIcon(L, 'guess'), []);

  const handleMapClick = useCallback(
    (lat: number, lng: number) => {
      if (disabled || !expanded) return;
      onGuess({ lat, lng });
    },
    [disabled, expanded, onGuess],
  );

  return (
    <div
      className={`absolute z-[1000] transition-all duration-300 ease-out border border-white/10 overflow-hidden shadow-2xl bg-[#1a1a2e]
        ${
          expanded
            ? 'bottom-6 right-6 w-[min(500px,calc(100vw-48px))] h-[400px] rounded-2xl'
            : 'bottom-6 right-6 w-[200px] h-[140px] rounded-xl hover:w-[240px] hover:h-[168px]'
        }
      `}
      onMouseEnter={() => {
        if (!expanded) setExpanded(true);
      }}
      onClick={() => {
        if (!expanded) setExpanded(true);
      }}
    >
      {/* Close / collapse button */}
      {expanded && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(false);
          }}
          className="absolute top-2.5 right-2.5 z-[1001] w-7 h-7 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white/80 text-sm transition-colors border border-white/10"
          aria-label="Collapse map"
        >
          ✕
        </button>
      )}

      {/* Prompt pill when expanded without pin */}
      {expanded && !guess && !disabled && (
        <div className="absolute top-2.5 left-2.5 z-[1001] bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white/70 pointer-events-none border border-white/10">
          Click map to place pin
        </div>
      )}

      {/* Leaflet map */}
      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={1}
        maxZoom={18}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
        attributionControl={false}
        className="!bg-[#1a1a2e]"
      >
        <TileLayer url={CARTO_DARK_TILE_URL} />
        <MapSizeInvalidator expanded={expanded} />
        {!disabled && expanded && <MapClickHandler onMapClick={handleMapClick} />}
        {guess && <Marker position={[guess.lat, guess.lng]} icon={guessIcon} />}
      </MapContainer>

      {/* GUESS button (only when pin placed + expanded) */}
      {guess && !disabled && expanded && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSubmit();
          }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1001] px-10 py-2.5 bg-[#6cb928] hover:bg-[#5da21f] text-white font-bold rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 uppercase tracking-wide text-sm cursor-pointer"
        >
          Guess
        </button>
      )}

      {/* Expand hint when collapsed */}
      {!expanded && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-2 pointer-events-none">
          <span className="text-white/70 text-[11px] font-medium">
            {guess ? 'Pin placed • Click to open' : 'Click to expand'}
          </span>
        </div>
      )}
    </div>
  );
}
