import { motion } from "framer-motion";
import { TIMELINE } from "@/lib/wedding-data";

export function LoveStory() {
  return (
    <section className="relative overflow-hidden py-32 mandala-bg">
      <div className="absolute inset-0 bg-aurora opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="MEMORIES IN THE SKY" title="Our Love Story" />

        <div className="relative mt-24">
          {/* Golden thread */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/60 to-transparent" />

          <div className="space-y-24">
            {TIMELINE.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: i * 0.05 }}
                className={`relative flex flex-col items-center md:flex-row ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8`}
              >
                <div className="md:w-1/2 md:px-12">
                  <motion.div
                    whileHover={{ rotateX: 4, rotateY: i % 2 === 0 ? 4 : -4, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="glass-strong rounded-3xl p-8 shadow-royal"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <p className="font-script text-3xl text-gold-grad">{t.year}</p>
                    <h3 className="mt-2 text-2xl sm:text-3xl text-gold-soft">{t.title}</h3>
                    <p className="mt-4 font-body text-lg leading-relaxed text-foreground/80">
                      {t.text}
                    </p>
                  </motion.div>
                </div>

                {/* Node */}
                <div className="absolute left-1/2 top-8 -translate-x-1/2 md:top-1/2 md:-translate-y-1/2">
                  <div className="grid h-12 w-12 place-items-center rounded-full glass-strong shadow-gold animate-glow-pulse">
                    <span className="text-xl">✦</span>
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="text-center"
    >
      <p className="font-display text-xs sm:text-sm tracking-[0.5em] text-gold/70">
        ✦ {eyebrow} ✦
      </p>
      <h2 className="mt-4 font-script text-5xl sm:text-7xl text-gold-grad text-shadow-gold">
        {title}
      </h2>
      <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </motion.div>
  );
}
