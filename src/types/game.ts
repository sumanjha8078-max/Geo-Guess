// ============================================================
// GeoGuess — Core Type Definitions
// ============================================================

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface GameLocation {
  id: string;
  lat: number;
  lng: number;
  heading: number;
  countryCode: string;
  country: string;
  city?: string;
  mapillaryImageId?: string;
}

export interface RoundState {
  roundNumber: number;       // 1-5
  location: GameLocation;
  guess: Coordinates | null;
  distance: number | null;   // meters
  score: number | null;      // 0-5000
  timeTaken: number | null;  // seconds
}

export interface GameSettings {
  mode: 'classic';
  movement: 'moving' | 'nm' | 'nmpz';
  timeLimit: number | null;  // seconds, null = unlimited
  mapType: 'world';
}

export type GameStatus =
  | 'setup'
  | 'loading'
  | 'playing'
  | 'round_result'
  | 'final_result';

export interface GameState {
  gameId: string;
  settings: GameSettings;
  currentRound: number;      // 1-5
  rounds: RoundState[];
  totalScore: number;
  status: GameStatus;
  startTime: number | null;  // timestamp when current round started
}

/** Medal thresholds for a 5-round game */
export type Medal = 'platinum' | 'gold' | 'silver' | 'bronze';

export function getMedal(totalScore: number): Medal {
  if (totalScore >= 25000) return 'platinum';
  if (totalScore >= 22500) return 'gold';
  if (totalScore >= 15000) return 'silver';
  return 'bronze';
}

export const MEDAL_LABELS: Record<Medal, { label: string; emoji: string; color: string }> = {
  platinum: { label: 'Platinum', emoji: '💎', color: '#e5e7eb' },
  gold:     { label: 'Gold',     emoji: '🥇', color: '#f59e0b' },
  silver:   { label: 'Silver',   emoji: '🥈', color: '#94a3b8' },
  bronze:   { label: 'Bronze',   emoji: '🥉', color: '#cd7f32' },
};
