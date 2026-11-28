'use client';

// ============================================================
// GeoGuess — Round Result Overlay
// Shows guess vs actual location, distance, score & next CTA
// ============================================================

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { RoundState } from '@/types/game';
import { formatDistance, formatTime } from '@/lib/scoring';

const ResultMap = dynamic(() => import('@/components/game/ResultMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-white/[0.03] animate-pulse rounded-2xl" />
  ),
});

interface RoundResultProps {
  round: RoundState;
  onNextRound: () => void;
}

export default function RoundResult({ round, onNextRound }: RoundResultProps) {
  const score = round.score ?? 0;
  const scorePercent = Math.round((score / 5000) * 100);
  const locationLabel = round.location.city
    ? `${round.location.city}, ${round.location.country}`
    : round.location.country;
  const isFinalRound = round.roundNumber >= 5;

  return (
    <div className="min-h-screen geo-bg flex items-center justify-center px-4 pt-20 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-5 sm:p-7 shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-white/40 block">
              Round {round.roundNumber} of 5
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">
              {locationLabel}
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/60">
            {round.location.countryCode}
          </span>
        </div>

        {/* Timeout notice when no pin was placed */}
        {!round.guess && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm">
            Time expired — no guess was placed this round.
          </div>
        )}

        {/* Result Map */}
        <div className="w-full h-[300px] sm:h-[360px] rounded-2xl overflow-hidden border border-white/10 mb-5">
          <ResultMap rounds={[round]} />
        </div>

        {/* Score progress bar */}
        <div className="mb-5">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-sm text-white/50">Round Score</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#6cb928] tabular-nums">
                {score.toLocaleString()}
              </span>
              <span className="text-xs text-white/30">/ 5,000 pts</span>
            </div>
          </div>
          <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${scorePercent}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-full bg-[#6cb928] rounded-full"
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-3.5">
            <span className="text-xs text-white/40 block mb-1">Distance</span>
            <span className="text-lg font-semibold text-white tabular-nums">
              {round.distance !== null ? formatDistance(round.distance) : 'No guess'}
            </span>
          </div>
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-3.5">
            <span className="text-xs text-white/40 block mb-1">Time Taken</span>
            <span className="text-lg font-semibold text-white font-mono tabular-nums">
              {round.timeTaken !== null ? formatTime(round.timeTaken) : '00:00'}
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white/[0.03] border border-white/5 rounded-2xl p-3.5">
            <span className="text-xs text-white/40 block mb-1">Accuracy</span>
            <span className="text-lg font-semibold text-[#6cb928] tabular-nums">
              {scorePercent}%
            </span>
          </div>
        </div>

        {/* Next round button */}
        <button
          type="button"
          onClick={onNextRound}
          className="w-full py-3.5 bg-[#6cb928] hover:bg-[#5da21f] text-white text-base font-bold rounded-full transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#6cb928]/20 cursor-pointer"
        >
          {isFinalRound ? 'View Final Results →' : 'Next Round →'}
        </button>
      </motion.div>
    </div>
  );
}
