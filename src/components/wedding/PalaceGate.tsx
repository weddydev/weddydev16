import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function PalaceGate({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      setGone(true);
      onEnter();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] overflow-hidden bg-temple"
        >
          {/* Sky glow */}
          <div className="absolute inset-0 bg-aurora opacity-70" />

          {/* Marigold garland */}
          <div className="absolute top-0 left-0 right-0 flex justify-around px-2 sm:px-8">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.span
                key={i}
                className="text-2xl sm:text-3xl"
                style={{ filter: "drop-shadow(0 0 8px rgba(255,138,61,0.6))" }}
                animate={{ y: [0, 6, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 3 + (i % 5) * 0.3, repeat: Infinity, delay: i * 0.05 }}
              >
                🌼
              </motion.span>
            ))}
          </div>

          {/* Diyas left */}
          <div className="absolute left-2 sm:left-8 bottom-10 flex flex-col gap-6">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="text-3xl sm:text-4xl animate-flicker"
                style={{ filter: "drop-shadow(0 0 16px #ffb74d)" }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
              >
                🪔
              </motion.span>
            ))}
          </div>
          <div className="absolute right-2 sm:right-8 bottom-10 flex flex-col gap-6">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="text-3xl sm:text-4xl animate-flicker"
                style={{ filter: "drop-shadow(0 0 16px #ffb74d)" }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 + 0.2 }}
              >
                🪔
              </motion.span>
            ))}
          </div>

          {/* Doors */}
          <motion.div
            className="absolute top-[8%] bottom-[6%] left-1/2 w-[46vw] origin-right rounded-l-[180px] border-r-2 border-gold/60"
            style={{
              transform: "translateX(-100%)",
              background:
                "linear-gradient(135deg, #4a0e1f 0%, #2a0612 50%, #1a0309 100%)",
              boxShadow: "inset -20px 0 60px rgba(255,209,102,0.15)",
            }}
            animate={opening ? { rotateY: -110 } : { rotateY: 0 }}
            transition={{ duration: 2, ease: [0.7, 0, 0.3, 1] }}
          >
            <DoorOrnament side="right" />
          </motion.div>
          <motion.div
            className="absolute top-[8%] bottom-[6%] left-1/2 w-[46vw] origin-left rounded-r-[180px] border-l-2 border-gold/60"
            style={{
              background:
                "linear-gradient(225deg, #4a0e1f 0%, #2a0612 50%, #1a0309 100%)",
              boxShadow: "inset 20px 0 60px rgba(255,209,102,0.15)",
            }}
            animate={opening ? { rotateY: 110 } : { rotateY: 0 }}
            transition={{ duration: 2, ease: [0.7, 0, 0.3, 1] }}
          >
            <DoorOrnament side="left" />
          </motion.div>

          {/* Center light burst */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full"
            style={{ background: "var(--gold)" }}
            animate={opening ? { scale: [1, 80], opacity: [0.4, 0] } : { scale: 1, opacity: 0.4 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />

          {/* CTA */}
          {!opening && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center"
            >
              <p className="font-script text-3xl sm:text-5xl text-gold-grad text-shadow-gold">
                Veer &amp; Anaya
              </p>
              <p className="mt-2 font-display text-xs sm:text-sm tracking-[0.4em] text-gold/80">
                INVITE YOU TO
              </p>
              <button
                onClick={handleEnter}
                className="mt-8 group relative overflow-hidden rounded-full glass-strong px-8 py-4 sm:px-10 sm:py-5 font-display text-sm sm:text-base tracking-[0.3em] text-gold shadow-gold transition hover:scale-105"
              >
                <span className="relative z-10">ENTER THE CELEBRATION</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              </button>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DoorOrnament({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-1/2 ${side === "left" ? "left-8" : "right-8"} -translate-y-1/2`}>
      <div className="grid place-items-center h-32 w-32 sm:h-48 sm:w-48 rounded-full border-2 border-gold/40 animate-spin-slow">
        <div className="h-20 w-20 sm:h-32 sm:w-32 rounded-full border border-gold/60 grid place-items-center">
          <span className="text-3xl sm:text-5xl">🕉️</span>
        </div>
      </div>
    </div>
  );
}
