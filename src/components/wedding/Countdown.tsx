import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { COUPLE } from "@/lib/wedding-data";
import { SectionTitle } from "./LoveStory";
import { Particles } from "./Particles";

function diff(target: Date) {
  const t = +target - Date.now();
  const s = Math.max(0, Math.floor(t / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

export function Countdown() {
  const target = new Date(COUPLE.date);
  const [t, setT] = useState(diff(target));
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { label: "Days", value: t.d },
    { label: "Hours", value: t.h },
    { label: "Minutes", value: t.m },
    { label: "Seconds", value: t.s },
  ];

  return (
    <section className="relative overflow-hidden py-32 bg-temple">
      <Particles mode="embers" density={80} />
      <div className="absolute inset-0 bg-aurora opacity-30" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <SectionTitle eyebrow="THE SACRED MOMENT" title="Until The Union" />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {units.map((u, i) => (
            <motion.div
              key={u.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative overflow-hidden rounded-2xl gold-border bg-indigo-deep/60 p-6 sm:p-8 shadow-royal"
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl animate-flicker" style={{ filter: "drop-shadow(0 0 12px #ffb74d)" }}>
                🪔
              </span>
              <motion.div
                key={u.value}
                initial={{ scale: 1.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="font-display text-5xl sm:text-7xl text-gold-grad text-shadow-gold"
              >
                {String(u.value).padStart(2, "0")}
              </motion.div>
              <p className="mt-2 font-display text-[10px] sm:text-xs tracking-[0.3em] text-gold/80">
                {u.label.toUpperCase()}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 font-script text-3xl sm:text-4xl text-gold-grad text-shadow-gold">
          ॐ शुभ विवाह
        </p>
      </div>
    </section>
  );
}
