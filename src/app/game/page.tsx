'use client';

// ============================================================
// GeoGuess — Active Game Page (/game)
// Orchestrates PanoramaViewer, GameHUD, GuessMap, RoundResult,
// and FinalResult across the 5-round lifecycle
// ============================================================

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import PanoramaViewer from '@/components/game/PanoramaViewer';
import GameHUD from '@/components/game/GameHUD';
import RoundResult from '@/components/game/RoundResult';
import FinalResult from '@/components/game/FinalResult';

const GuessMap = dynamic(() => import('@/components/game/GuessMap'), {
  ssr: false,
});

export default function GamePage() {
  const router = useRouter();
  const {
    gameId,
    settings,
    currentRound,
    rounds,
    totalScore,
    status,
    setGuess,
    submitGuess,
    nextRound,
    startGame,
  } = useGameStore();

  const hasActiveGame = rounds.length > 0 && status !== 'setup';
  const currentRoundData =
    rounds.find((r) => r.roundNumber === currentRound) ?? null;

  useEffect(() => {
    if (!hasActiveGame) {
      router.replace('/');
    }
  }, [hasActiveGame, router]);

  if (!hasActiveGame || !currentRoundData) {
    return (
      <div className="min-h-screen geo-bg flex flex-col items-center justify-center px-4 text-center">
        <div className="w-12 h-12 border-4 border-white/10 border-t-[#6cb928] rounded-full animate-spin mb-4" />
        <p className="text-white/60 text-sm mb-3">
          No active game found. Redirecting to home…
        </p>
        <Link
          href="/"
          className="text-xs text-[#6cb928] hover:underline"
        >
          Return to setup
        </Link>
      </div>
    );
  }

  if (status === 'final_result') {
    return (
      <FinalResult
        rounds={rounds}
        totalScore={totalScore}
        settings={settings}
        onPlayAgain={() => startGame(settings)}
        onBackHome={() => router.push('/')}
      />
    );
  }

  if (status === 'round_result') {
    return (
      <div className="relative min-h-screen bg-[#0a0a0a]">
        <GameHUD />
        <RoundResult round={currentRoundData} onNextRound={nextRound} />
      </div>
    );
  }

  const roundInstanceKey = `${gameId}-${currentRoundData.roundNumber}`;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0a0a0a]">
      <PanoramaViewer
        key={roundInstanceKey}
        lat={currentRoundData.location.lat}
        lng={currentRoundData.location.lng}
        heading={currentRoundData.location.heading}
        mapillaryImageId={currentRoundData.location.mapillaryImageId}
        movement={settings.movement}
      />

      <GameHUD />

      <GuessMap
        key={roundInstanceKey}
        onGuess={setGuess}
        onSubmit={submitGuess}
        guess={currentRoundData.guess}
      />
    </main>
  );
}
