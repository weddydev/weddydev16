import { motion } from "framer-motion";
import { useState } from "react";
import { SectionTitle } from "./LoveStory";

export function Venue() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-aurora opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="JOURNEY TO THE PALACE" title="The Venue" />

        <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden rounded-3xl gold-border shadow-royal"
          >
            <div
              className="aspect-[4/3] bg-cover bg-center transition-transform duration-1000 hover:scale-110"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=85')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-deep via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display text-xs tracking-[0.4em] text-gold/80">RAJASTHAN</p>
              <h3 className="font-script text-4xl text-gold-grad text-shadow-gold">
                The Royal Orchid Palace
              </h3>
            </div>
            {/* Lanterns */}
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute text-2xl"
                style={{ left: `${20 + i * 30}%`, top: `${10 + (i % 2) * 15}%`, filter: "drop-shadow(0 0 12px #ffd166)" }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity }}
              >
                🏮
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="space-y-6"
          >
            <p className="font-body text-lg leading-relaxed text-foreground/85">
              Set against the Aravalli hills, the Royal Orchid Palace is a 17th-century
              haveli reborn — frescoed corridors, mirrored ceilings, and gardens lit by a
              thousand diyas. Join us where royalty once danced.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=Royal+Orchid+Jaipur"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-gold-grad px-6 py-3 font-display text-xs tracking-[0.3em] text-primary-foreground shadow-gold transition hover:scale-105"
              >
                OPEN IN MAPS
              </a>
              <button
                onClick={() => setExpanded((v) => !v)}
                className="rounded-full glass-strong px-6 py-3 font-display text-xs tracking-[0.3em] text-gold transition hover:scale-105"
              >
                {expanded ? "HIDE TRAVEL INFO" : "VIEW TRAVEL INFO"}
              </button>
            </div>

            <motion.div
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard title="Stay" body="Suites blocked at Taj Rambagh & ITC Rajputana. Use code VEER-ANAYA." />
                <InfoCard title="Parking" body="Complimentary valet at the haveli's east gate." />
                <InfoCard title="Travel" body="Shuttle service from Jaipur Intl. Airport (JAI), every hour." />
                <InfoCard title="Assistance" body="Concierge: +91 98765 43210 · concierge@veeranaya.in" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl glass p-5">
      <p className="font-display text-xs tracking-[0.3em] text-gold/80">{title.toUpperCase()}</p>
      <p className="mt-2 text-sm text-foreground/85">{body}</p>
    </div>
  );
}
