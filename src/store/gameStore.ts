// ============================================================
// GeoGuess — Zustand Game Store
// Manages the complete single-player game lifecycle
// ============================================================

import { create } from 'zustand';
import {
  Coordinates,
  GameLocation,
  GameSettings,
  GameState,
  GameStatus,
  RoundState,
} from '@/types/game';
import { haversineDistance, calculateScore } from '@/lib/scoring';
import { getRandomLocations } from '@/lib/locations';

interface GameActions {
  /** Initialize a new game with the given settings */
  startGame: (settings: GameSettings) => void;

  /** Set the player's guess pin coordinates for the current round */
  setGuess: (coords: Coordinates) => void;

  /** Submit the current guess, calculate score & distance */
  submitGuess: () => void;

  /** Finalize the current round when time expires (scores 0 if no pin placed) */
  handleTimeout: () => void;

  /** Move to the next round (or final results) */
  nextRound: () => void;

  /** Reset everything back to setup screen */
  resetGame: () => void;

  /** Manually update game status */
  setStatus: (status: GameStatus) => void;
}

type GameStore = GameState & GameActions;

const INITIAL_STATE: GameState = {
  gameId: '',
  settings: { mode: 'classic', movement: 'moving', timeLimit: null, mapType: 'world' },
  currentRound: 1,
  rounds: [],
  totalScore: 0,
  status: 'setup',
  startTime: null,
};

function buildRounds(locations: GameLocation[]): RoundState[] {
  return locations.map((loc, i) => ({
    roundNumber: i + 1,
    location: loc,
    guess: null,
    distance: null,
    score: null,
    timeTaken: null,
  }));
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...INITIAL_STATE,

  startGame: (settings: GameSettings) => {
    const locations = getRandomLocations(5);
    set({
      gameId: crypto.randomUUID(),
      settings,
      currentRound: 1,
      rounds: buildRounds(locations),
      totalScore: 0,
      status: 'playing',
      startTime: Date.now(),
    });
  },

  setGuess: (coords: Coordinates) => {
    const { currentRound, rounds } = get();
    const updated = rounds.map((r) =>
      r.roundNumber === currentRound ? { ...r, guess: coords } : r,
    );
    set({ rounds: updated });
  },

  submitGuess: () => {
    const { currentRound, rounds, totalScore, startTime } = get();
    const round = rounds.find((r) => r.roundNumber === currentRound);

    if (!round || !round.guess) return;

    const target: Coordinates = {
      lat: round.location.lat,
      lng: round.location.lng,
    };
    const distance = haversineDistance(target, round.guess);
    const score = calculateScore(distance);
    const timeTaken = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;

    const updated = rounds.map((r) =>
      r.roundNumber === currentRound
        ? { ...r, distance, score, timeTaken }
        : r,
    );

    set({
      rounds: updated,
      totalScore: totalScore + score,
      status: 'round_result',
    });
  },

  handleTimeout: () => {
    const { currentRound, rounds, settings, status, startTime, submitGuess } = get();
    if (status !== 'playing') return;

    const round = rounds.find((r) => r.roundNumber === currentRound);
    if (!round) return;

    // Score any already-placed pin before timing out
    if (round.guess) {
      submitGuess();
      return;
    }

    const elapsed = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;
    const timeTaken = settings.timeLimit ?? elapsed;

    const updated = rounds.map((r) =>
      r.roundNumber === currentRound
        ? { ...r, distance: null, score: 0, timeTaken }
        : r,
    );

    set({
      rounds: updated,
      status: 'round_result',
    });
  },

  nextRound: () => {
    const { currentRound } = get();

    if (currentRound >= 5) {
      set({ status: 'final_result' });
      return;
    }

    set({
      currentRound: currentRound + 1,
      status: 'playing',
      startTime: Date.now(),
    });
  },

  resetGame: () => {
    set({ ...INITIAL_STATE });
  },

  setStatus: (status: GameStatus) => {
    set({ status });
  },
}));
