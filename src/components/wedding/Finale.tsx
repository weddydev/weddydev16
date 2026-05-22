import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Finale() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lanternsY = useTransform(scrollYProgress, [0, 1], ["0%", "-160%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8], [0, 1, 1]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-temple">
      {/* Starfield */}
      {Array.from({ length: 80 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-px w-px rounded-full bg-gold"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 70}%`,
            opacity: 0.3 + Math.random() * 0.7,
            boxShadow: "0 0 4px #ffd166",
          }}
        />
      ))}

      {/* Rising lanterns */}
      <motion.div style={{ y: lanternsY }} className="absolute inset-x-0 bottom-0 h-[200vh]">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-3xl sm:text-4xl"
            style={{
              left: `${(i * 7 + 5) % 95}%`,
              bottom: `${(i * 60) % 1800}px`,
              filter: "drop-shadow(0 0 24px #ffd166)",
            }}
          >
            🏮
          </span>
        ))}
      </motion.div>

      {/* Couple silhouette */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-indigo-deep to-transparent" />
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-display text-xs tracking-[0.5em] text-gold/70">✦ THE BLESSING ✦</p>
        <h2 className="mt-6 font-script text-5xl sm:text-8xl text-gold-grad text-shadow-gold leading-tight">
          Some souls are destined<br />to meet forever.
        </h2>
        <p className="mt-8 font-body text-lg text-foreground/80">
          With gratitude — Veer &amp; Anaya
        </p>
        <a
          href="#blessings"
          className="mt-10 inline-block rounded-full bg-gold-grad px-10 py-4 font-display text-xs tracking-[0.3em] text-primary-foreground shadow-gold transition hover:scale-105"
        >
          SEND YOUR BLESSINGS
        </a>
      </motion.div>
    </section>
  );
}
