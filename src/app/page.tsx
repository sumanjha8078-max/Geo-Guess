'use client';

// ============================================================
// GeoGuess — Landing Page
// Dark-themed home screen with play button & settings
// ============================================================

import { useLayoutEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { GameSettings } from '@/types/game';
import { motion } from 'framer-motion';

const MOVEMENTS = [
  { value: 'moving' as const, label: 'Moving', desc: 'Full movement & zoom' },
  { value: 'nm' as const, label: 'No Move', desc: 'Pan & zoom only' },
  { value: 'nmpz' as const, label: 'NMPZ', desc: 'No move, pan, or zoom' },
];

const TIME_LIMITS = [
  { value: null, label: 'No limit' },
  { value: 30, label: '30s' },
  { value: 60, label: '1 min' },
  { value: 120, label: '2 min' },
  { value: 300, label: '5 min' },
];

export default function Home() {
  const router = useRouter();
  const { startGame } = useGameStore();
  const [showSetup, setShowSetup] = useState(false);

  // Reset setup panel when hidden by Next.js <Activity> navigation
  useLayoutEffect(() => {
    return () => {
      setShowSetup(false);
    };
  }, []);

  const [settings, setSettings] = useState<GameSettings>({
    mode: 'classic',
    movement: 'moving',
    timeLimit: null,
    mapType: 'world',
  });

  const handlePlay = () => {
    startGame(settings);
    router.push('/game');
  };

  return (
    <div className="min-h-screen geo-bg flex flex-col">
      {/* ── Navbar ──────────────────────────────────────────── */}
      <nav className="flex items-center justify-between px-6 sm:px-8 py-5">
        <div className="text-xl font-bold tracking-tight">
          <span className="text-[#6cb928]">Geo</span>
          <span className="text-white">Guess</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-sm text-white/30">
          <span>120 locations</span>
          <span>•</span>
          <span>6 continents</span>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl w-full"
        >
          <div className="text-7xl mb-6 select-none">🌍</div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            <span className="text-[#6cb928]">Geo</span>
            <span className="text-white">Guess</span>
          </h1>

          <p className="text-lg text-white/40 mb-10 max-w-md mx-auto leading-relaxed">
            Explore random locations around the world and test your geography
            knowledge. Can you pinpoint where you are?
          </p>

          {/* ── Play / Setup toggle ─────────────────────────── */}
          {!showSetup ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSetup(true)}
              className="px-14 py-4 bg-[#6cb928] hover:bg-[#5da21f] text-white text-xl font-bold rounded-full shadow-lg shadow-[#6cb928]/20 transition-colors animate-pulse-green"
            >
              ▶&ensp;Play
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 max-w-md mx-auto text-left"
            >
              <h2 className="text-xl font-bold text-white mb-6 text-center">
                Game Settings
              </h2>

              {/* Movement mode */}
              <div className="mb-6">
                <label className="text-xs text-white/40 uppercase tracking-wider mb-2.5 block">
                  Movement
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {MOVEMENTS.map((m) => (
                    <button
                      key={m.value}
                      onClick={() =>
                        setSettings((s) => ({ ...s, movement: m.value }))
                      }
                      className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${
                        settings.movement === m.value
                          ? 'bg-[#6cb928] text-white shadow-lg shadow-[#6cb928]/20'
                          : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'
                      }`}
                    >
                      <div className="font-semibold">{m.label}</div>
                      <div className="text-[10px] opacity-60 mt-0.5">
                        {m.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time limit */}
              <div className="mb-8">
                <label className="text-xs text-white/40 uppercase tracking-wider mb-2.5 block">
                  Time per round
                </label>
                <div className="flex gap-2 flex-wrap">
                  {TIME_LIMITS.map((t) => (
                    <button
                      key={String(t.value)}
                      onClick={() =>
                        setSettings((s) => ({ ...s, timeLimit: t.value }))
                      }
                      className={`py-2 px-4 rounded-full text-sm font-medium transition-all ${
                        settings.timeLimit === t.value
                          ? 'bg-[#6cb928] text-white'
                          : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Start */}
              <button
                onClick={handlePlay}
                className="w-full py-4 bg-[#6cb928] hover:bg-[#5da21f] text-white text-lg font-bold rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#6cb928]/20"
              >
                Start Game →
              </button>

              <button
                onClick={() => setShowSetup(false)}
                className="mt-3 w-full py-2 text-white/25 hover:text-white/40 text-sm transition-colors"
              >
                Back
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* ── Feature cards ─────────────────────────────────── */}
        {!showSetup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full px-4"
          >
            {[
              {
                icon: '📍',
                title: '120+ Locations',
                desc: 'Hand-picked spots across 6 continents',
              },
              {
                icon: '🏆',
                title: 'Score System',
                desc: 'Earn up to 5,000 points per round',
              },
              {
                icon: '🎯',
                title: '3 Modes',
                desc: 'Moving, No Move, or NMPZ challenge',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-white/[0.03] border border-white/5 rounded-2xl p-5 text-center hover:bg-white/[0.05] transition-colors"
              >
                <div className="text-3xl mb-2">{f.icon}</div>
                <h3 className="font-semibold text-white text-sm mb-1">
                  {f.title}
                </h3>
                <p className="text-xs text-white/30">{f.desc}</p>
              </div>
            ))}
          </motion.div>
        )}
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="text-center py-6 text-white/15 text-xs">
        Built with Next.js, Mapillary &amp; Leaflet
      </footer>
    </div>
  );
}
