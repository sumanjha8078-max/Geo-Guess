'use client';

// ============================================================
// GeoGuess — Game Heads-Up Display
// Shows round progress, timer, and running score
// ============================================================

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useGameStore } from '@/store/gameStore';
import { formatTime } from '@/lib/scoring';

export default function GameHUD() {
  const { currentRound, totalScore, settings, startTime, status, handleTimeout } =
    useGameStore();
  const [now, setNow] = useState(() => Date.now());

  // ── Tick clock only while actively playing ───────────────
  useEffect(() => {
    if (!startTime || status !== 'playing') return;

    const id = setInterval(() => {
      setNow(Date.now());
    }, 250);
    return () => clearInterval(id);
  }, [startTime, status]);

  // Clamp at 0 so a stale `now` from before the new round's `startTime` never yields negative elapsed
  const elapsed =
    startTime && status === 'playing'
      ? Math.max(0, Math.floor((now - startTime) / 1000))
      : 0;

  // ── Auto-submit / timeout when time expires ──────────────
  const timeLimit = settings.timeLimit;
  const remaining = timeLimit !== null ? Math.max(0, timeLimit - elapsed) : null;
  const isLow = remaining !== null && remaining <= 10;

  useEffect(() => {
    if (
      timeLimit !== null &&
      startTime !== null &&
      status === 'playing' &&
      now - startTime >= timeLimit * 1000
    ) {
      handleTimeout();
    }
  }, [now, startTime, timeLimit, status, handleTimeout]);

  return (
    <div className="absolute top-0 left-0 right-0 z-[999] flex items-center justify-between px-4 sm:px-6 py-3 pointer-events-none">
      {/* ── Left: Logo ──────────────────────────────────────── */}
      <div className="pointer-events-auto">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight select-none hover:opacity-80 transition-opacity bg-black/40 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10 inline-flex items-center"
        >
          <span className="text-[#6cb928]">Geo</span>
          <span className="text-white">Guess</span>
        </Link>
      </div>

      {/* ── Center: Round dots ──────────────────────────────── */}
      <div className="flex items-center gap-2.5 bg-black/40 backdrop-blur-sm px-5 py-2 rounded-full border border-white/10">
        {[1, 2, 3, 4, 5].map((r) => (
          <div
            key={r}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              r < currentRound
                ? 'bg-[#6cb928]'
                : r === currentRound
                  ? 'bg-white ring-2 ring-[#6cb928]/50 scale-125'
                  : 'bg-white/20'
            }`}
          />
        ))}
        <span className="text-white/50 text-xs ml-1.5 font-mono tabular-nums">
          {currentRound}/5
        </span>
      </div>

      {/* ── Right: Timer + Score ─────────────────────────────── */}
      <div className="flex items-center gap-3 pointer-events-auto">
        {/* Timer (shown while playing) */}
        {status === 'playing' && (
          <div
            className={`flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3.5 py-1.5 rounded-full border text-sm font-mono tabular-nums ${
              isLow ? 'border-red-500/50' : 'border-white/10'
            }`}
          >
            <svg
              className="w-3.5 h-3.5 text-white/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className={isLow ? 'text-red-400' : 'text-white/70'}>
              {remaining !== null ? formatTime(remaining) : formatTime(elapsed)}
            </span>
          </div>
        )}

        {/* Score */}
        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10 text-sm">
          <span className="text-[#6cb928] font-bold tabular-nums">
            {totalScore.toLocaleString()}
          </span>
          <span className="text-white/30 text-xs">pts</span>
        </div>
      </div>
    </div>
  );
}
