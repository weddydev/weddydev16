import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { EVENTS } from "@/lib/wedding-data";
import { SectionTitle } from "./LoveStory";
import { Particles } from "./Particles";

export function Events() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mandapY = useTransform(scrollYProgress, [0, 0.5], ["100%", "0%"]);
  const mandapScale = useTransform(scrollYProgress, [0, 0.5], [0.6, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden py-32 bg-temple">
      <Particles mode="embers" density={50} />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="MANDAP RISING" title="The Celebrations" />

        {/* Rising mandap */}
        <motion.div
          style={{ y: mandapY, scale: mandapScale }}
          className="pointer-events-none mx-auto mt-16 grid h-72 w-full max-w-2xl place-items-end"
        >
          <Mandap />
        </motion.div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((e, i) => (
            <EventCard key={e.name} event={e} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EventCard({ event, index }: { event: typeof EVENTS[number]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl glass-strong p-6 shadow-royal transition-all hover:-translate-y-1 hover:shadow-gold"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
        <div className="shimmer absolute inset-0" />
      </div>
      <div className="relative">
        <div className="flex items-start justify-between">
          <span className="text-4xl animate-flicker" style={{ filter: "drop-shadow(0 0 16px var(--gold))" }}>
            {event.icon}
          </span>
          <span className="font-display text-xs tracking-[0.3em] text-gold/70">{event.date}</span>
        </div>
        <h3 className="mt-4 font-script text-4xl text-gold-grad">{event.name}</h3>
        <p className="mt-2 text-sm text-foreground/70">{event.time} · {event.dress}</p>

        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-4 text-xs font-display tracking-[0.3em] text-gold transition hover:text-gold-soft"
        >
          {open ? "− HIDE" : "+ DETAILS"}
        </button>

        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden"
        >
          <div className="mt-4 space-y-2 border-t border-gold/20 pt-4 text-sm">
            <p className="text-foreground/80"><span className="text-gold">Venue:</span> {event.venue}</p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(event.venue + ", Jaipur")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-2 rounded-full bg-gold-grad px-4 py-1.5 text-xs font-display tracking-[0.2em] text-primary-foreground"
            >
              OPEN MAP
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Mandap() {
  return (
    <svg viewBox="0 0 600 280" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#ffd166" />
          <stop offset="1" stopColor="#b8860b" />
        </linearGradient>
      </defs>
      {/* Pillars */}
      <rect x="80" y="80" width="20" height="180" fill="url(#gold)" opacity="0.85" />
      <rect x="500" y="80" width="20" height="180" fill="url(#gold)" opacity="0.85" />
      {/* Canopy */}
      <path d="M40,80 Q300,-20 560,80 L520,80 Q300,30 80,80 Z" fill="url(#gold)" opacity="0.85" />
      <path d="M60,90 Q300,20 540,90" stroke="url(#gold)" strokeWidth="2" />
      {/* Hanging florals */}
      {[120, 200, 280, 360, 440].map((x) => (
        <g key={x}>
          <line x1={x} y1="80" x2={x} y2="110" stroke="#ff8a3d" strokeWidth="2" />
          <circle cx={x} cy="115" r="6" fill="#ff8a3d" />
        </g>
      ))}
      {/* Top finial */}
      <circle cx="300" cy="40" r="8" fill="url(#gold)" />
      <path d="M300,20 L300,48" stroke="url(#gold)" strokeWidth="2" />
    </svg>
  );
}
