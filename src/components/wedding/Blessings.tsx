import { motion } from "framer-motion";
import { useState } from "react";
import { INITIAL_BLESSINGS } from "@/lib/wedding-data";
import { SectionTitle } from "./LoveStory";

export function Blessings() {
  const [wishes, setWishes] = useState(INITIAL_BLESSINGS);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !msg) return;
    setWishes([{ name, message: msg }, ...wishes]);
    setName(""); setMsg("");
  };

  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-aurora opacity-60" />
      {/* Floating lanterns background */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute text-3xl"
          style={{ left: `${(i * 13) % 100}%`, bottom: -40, filter: "drop-shadow(0 0 20px #ffd166)" }}
          animate={{ y: [-50, -1200] }}
          transition={{ duration: 25 + i * 3, repeat: Infinity, delay: i * 2, ease: "linear" }}
        >
          🏮
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-5xl px-6">
        <SectionTitle eyebrow="FLOATING WISHES" title="Blessings Wall" />

        <form onSubmit={submit} className="mx-auto mt-12 max-w-2xl glass-strong rounded-2xl p-6 shadow-royal">
          <div className="grid gap-3 sm:grid-cols-[1fr_2fr_auto]">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-xl bg-indigo-deep/60 border border-gold/30 px-4 py-3 outline-none focus:border-gold"
            />
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="A blessing for the couple..."
              className="rounded-xl bg-indigo-deep/60 border border-gold/30 px-4 py-3 outline-none focus:border-gold"
            />
            <button className="rounded-xl bg-gold-grad px-6 py-3 font-display text-xs tracking-[0.3em] text-primary-foreground shadow-gold hover:scale-105 transition">
              SEND ✦
            </button>
          </div>
        </form>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishes.map((w, i) => (
            <motion.div
              key={`${w.name}-${i}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (i % 6) * 0.07 }}
              animate={{ y: [0, -6, 0] }}
              className="glass rounded-2xl p-6 shadow-royal"
              style={{ animation: `floatY ${4 + i % 3}s ease-in-out ${i * 0.3}s infinite` }}
            >
              <p className="text-2xl text-gold/80">"</p>
              <p className="font-body text-base leading-relaxed text-foreground/90">{w.message}</p>
              <p className="mt-3 font-script text-xl text-gold-grad">— {w.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`@keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }`}</style>
    </section>
  );
}
