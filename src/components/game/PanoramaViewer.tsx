'use client';

// ============================================================
// GeoGuess — Panorama Viewer
// Primary: Mapillary street-level panorama
// Fallback: ESRI satellite aerial tiles via Leaflet
// ============================================================

import { useEffect, useRef, useState } from 'react';
import type { Viewer as MapillaryViewer } from 'mapillary-js';
import type * as LeafletTypes from 'leaflet';
import 'mapillary-js/dist/mapillary.css';
import { findNearbyImage, getMapillaryToken } from '@/lib/mapillary';
import { ESRI_SATELLITE_TILE_URL } from '@/lib/mapConfig';

interface PanoramaViewerProps {
  lat: number;
  lng: number;
  heading: number;
  mapillaryImageId?: string;
  movement: 'moving' | 'nm' | 'nmpz';
}

interface ViewerResolvedState {
  key: string;
  mode: 'mapillary' | 'satellite';
}

export default function PanoramaViewer({
  lat,
  lng,
  heading,
  mapillaryImageId,
  movement,
}: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<MapillaryViewer | null>(null);
  const satelliteMapRef = useRef<HTMLDivElement>(null);
  const satelliteInstanceRef = useRef<LeafletTypes.Map | null>(null);

  const roundKey = `${lat}:${lng}:${mapillaryImageId ?? ''}:${movement}`;
  const [resolved, setResolved] = useState<ViewerResolvedState | null>(null);

  const loading = resolved?.key !== roundKey;
  const mode = resolved?.key === roundKey ? resolved.mode : 'satellite';

  // ── Mapillary panorama (with satellite fallback) ─────────
  useEffect(() => {
    let cancelled = false;
    let loadTimeout: ReturnType<typeof setTimeout> | undefined;

    async function initViewer() {
      const token = getMapillaryToken();

      if (!token) {
        if (!cancelled) setResolved({ key: roundKey, mode: 'satellite' });
        return;
      }

      try {
        let imageId = mapillaryImageId;
        if (!imageId) {
          const nearby = await findNearbyImage(lat, lng, token);
          if (nearby) imageId = nearby.id;
        }

        if (!imageId || cancelled) {
          if (!cancelled) setResolved({ key: roundKey, mode: 'satellite' });
          return;
        }

        const { Viewer } = await import('mapillary-js');

        if (cancelled || !containerRef.current) return;

        if (viewerRef.current) {
          try {
            viewerRef.current.remove();
          } catch {}
          viewerRef.current = null;
        }

        const allowMove = movement === 'moving';
        const allowLook = movement !== 'nmpz';

        const viewer = new Viewer({
          accessToken: token,
          container: containerRef.current,
          imageId,
          component: {
            cover: false,
            direction: allowMove,
            sequence: allowMove,
            spatial: allowMove,
            zoom: allowLook,
            bearing: allowLook,
            pointer: allowLook,
            keyboard: movement === 'nmpz'
              ? false
              : allowMove
                ? true
                : {
                    keyPlay: false,
                    keySequenceNavigation: false,
                    keySpatialNavigation: false,
                    keyZoom: true,
                  },
          },
        });

        viewerRef.current = viewer;

        // Safety fallback if WebGL / image load stalls
        loadTimeout = setTimeout(() => {
          if (!cancelled) {
            try {
              viewer.remove();
            } catch {}
            viewerRef.current = null;
            setResolved({ key: roundKey, mode: 'satellite' });
          }
        }, 12000);

        viewer.on('load', () => {
          if (loadTimeout) clearTimeout(loadTimeout);
          if (!cancelled) setResolved({ key: roundKey, mode: 'mapillary' });
        });
      } catch (err) {
        console.error('Mapillary init error:', err);
        if (!cancelled) {
          setResolved({ key: roundKey, mode: 'satellite' });
        }
      }
    }

    initViewer();

    return () => {
      cancelled = true;
      if (loadTimeout) clearTimeout(loadTimeout);
      if (viewerRef.current) {
        try {
          viewerRef.current.remove();
        } catch {}
        viewerRef.current = null;
      }
    };
  }, [lat, lng, mapillaryImageId, movement, roundKey]);

  // ── Satellite fallback (Leaflet + ESRI) ──────────────────
  useEffect(() => {
    if (mode !== 'satellite' || loading) return;
    if (!satelliteMapRef.current || satelliteInstanceRef.current) return;

    let cancelled = false;
    let map: LeafletTypes.Map | undefined;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    import('leaflet').then((L) => {
      if (cancelled || !satelliteMapRef.current) return;

      map = L.map(satelliteMapRef.current, {
        center: [lat, lng],
        zoom: 16,
        minZoom: 13,
        maxZoom: 19,
        zoomControl: false,
        attributionControl: false,
        dragging: movement !== 'nmpz',
        scrollWheelZoom: movement !== 'nmpz',
        doubleClickZoom: false,
        keyboard: false,
        touchZoom: movement !== 'nmpz',
      });

      L.tileLayer(ESRI_SATELLITE_TILE_URL, { maxZoom: 19 }).addTo(map);

      satelliteInstanceRef.current = map;
      resizeTimer = setTimeout(() => {
        if (!cancelled) map?.invalidateSize();
      }, 100);
    });

    return () => {
      cancelled = true;
      if (resizeTimer) clearTimeout(resizeTimer);
      if (map) {
        try {
          map.remove();
        } catch {}
      }
      satelliteInstanceRef.current = null;
    };
  }, [mode, loading, lat, lng, movement]);

  return (
    <div className="relative w-full h-full bg-[#0a0a0a]">
      {/* Loading spinner */}
      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0a0a0a]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 border-4 border-white/10 border-t-[#6cb928] rounded-full animate-spin" />
            <p className="text-white/50 text-sm">Loading panorama…</p>
          </div>
        </div>
      )}

      {/* Mapillary container */}
      <div
        ref={containerRef}
        className={`w-full h-full ${mode !== 'mapillary' || loading ? 'hidden' : ''}`}
      />

      {/* Satellite fallback container */}
      {mode === 'satellite' && !loading && (
        <div className="relative w-full h-full satellite-pano">
          <div ref={satelliteMapRef} className="w-full h-full" />

          {/* Mode indicator badge */}
          <div className="absolute top-16 left-4 z-[500] bg-black/70 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white/70 flex items-center gap-2 pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            Satellite View
            {movement === 'nmpz' && (
              <span className="text-xs text-white/40 ml-1">(Locked)</span>
            )}
          </div>

          {/* Compass rose */}
          <div
            className="absolute bottom-6 left-4 z-[500] w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 pointer-events-none"
            title={`Heading ${heading}°`}
          >
            <div
              className="text-white/80 text-lg transition-transform"
              style={{ transform: `rotate(${heading}deg)` }}
            >
              ↑
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
