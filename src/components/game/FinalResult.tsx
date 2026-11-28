'use client';

// ============================================================
// GeoGuess — Final Game Summary
// Displays medal, total score, all-rounds map, and breakdown
// ============================================================

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  GameSettings,
  MEDAL_LABELS,
  RoundState,
  getMedal,
} from '@/types/game';
import { formatDistance, formatTime } from '@/lib/scoring';

const ResultMap = dynamic(() => import('@/components/game/ResultMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-white/[0.03] animate-pulse rounded-2xl" />
  ),
});

const MOVEMENT_LABEL: Record<GameSettings['movement'], string> = {
  moving: 'Moving',
  nm: 'No Move',
  nmpz: 'NMPZ',
};

interface FinalResultProps {
  rounds: RoundState[];
  totalScore: number;
  settings: GameSettings;
  onPlayAgain: () => void;
  onBackHome: () => void;
}

export default function FinalResult({
  rounds,
  totalScore,
  settings,
  onPlayAgain,
  onBackHome,
}: FinalResultProps) {
  const medal = getMedal(totalScore);
  const medalInfo = MEDAL_LABELS[medal];
  const scorePercent = Math.round((totalScore / 25000) * 100);

  return (
    <div className="min-h-screen geo-bg py-10 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl"
      >
        {/* Header & Medal */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2 select-none">{medalInfo.emoji}</div>
          <span
            className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-white/10 bg-white/5 mb-3"
            style={{ color: medalInfo.color }}
          >
            {medalInfo.label} Medal
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Game Complete
          </h1>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-4xl sm:text-5xl font-bold text-[#6cb928] tabular-nums">
              {totalScore.toLocaleString()}
            </span>
            <span className="text-white/40 text-base">/ 25,000 pts</span>
          </div>
          <p className="text-xs text-white/40 mt-2">
            {MOVEMENT_LABEL[settings.movement]} •{' '}
            {settings.timeLimit ? `${formatTime(settings.timeLimit)} / round` : 'No time limit'}
          </p>
        </div>

        {/* Overall progress bar */}
        <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden mb-6 max-w-lg mx-auto">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${scorePercent}%` }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="h-full bg-[#6cb928] rounded-full"
          />
        </div>

        {/* All 5 rounds overview map */}
        <div className="w-full h-[280px] sm:h-[340px] rounded-2xl overflow-hidden border border-white/10 mb-6">
          <ResultMap rounds={rounds} />
        </div>

        {/* Round-by-round breakdown */}
        <div className="space-y-2.5 mb-7">
          {rounds.map((round) => {
            const loc = round.location.city
              ? `${round.location.city}, ${round.location.country}`
              : round.location.country;
            const roundScore = round.score ?? 0;

            return (
              <div
                key={round.roundNumber}
                className="flex items-center justify-between gap-3 bg-white/[0.03] border border-white/5 rounded-2xl px-4 py-3 text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-white/10 text-white/80 font-bold text-xs flex items-center justify-center shrink-0">
                    {round.roundNumber}
                  </span>
                  <div className="min-w-0">
                    <div className="font-medium text-white truncate">
                      {loc}
                    </div>
                    <div className="text-xs text-white/40">
                      {round.distance !== null
                        ? formatDistance(round.distance)
                        : 'No guess'}{' '}
                      •{' '}
                      {round.timeTaken !== null
                        ? formatTime(round.timeTaken)
                        : '00:00'}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-[#6cb928] tabular-nums">
                    {roundScore.toLocaleString()}
                  </span>
                  <span className="text-xs text-white/30 ml-1">pts</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex-1 py-3.5 bg-[#6cb928] hover:bg-[#5da21f] text-white font-bold rounded-full transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#6cb928]/20 cursor-pointer"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="flex-1 py-3.5 bg-white/5 hover:bg-white/10 text-white/80 font-semibold rounded-full border border-white/10 transition-colors cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
