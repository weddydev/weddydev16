import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GALLERY } from "@/lib/wedding-data";
import { SectionTitle } from "./LoveStory";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="relative py-32">
      <div className="absolute inset-0 mandala-bg opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="FLOATING MEMORIES" title="Gallery" />

        <div className="mt-20 columns-2 gap-4 sm:gap-6 md:columns-3 lg:columns-4 [&>*]:mb-4 sm:[&>*]:mb-6">
          {GALLERY.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08 }}
              whileHover={{ rotateX: 4, rotateY: -4, scale: 1.03 }}
              onClick={() => setActive(i)}
              className="group relative block w-full overflow-hidden rounded-2xl gold-border shadow-royal"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full transition-transform duration-700 group-hover:scale-110"
                style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 2 === 0 ? "4/5" : "1/1" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-deep/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="shimmer absolute inset-0" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] grid place-items-center bg-indigo-deep/95 p-6"
            onClick={() => setActive(null)}
          >
            <motion.img
              key={active}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              src={GALLERY[active].src}
              alt={GALLERY[active].alt}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl gold-border shadow-royal"
            />
            <button
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 rounded-full glass-strong px-4 py-2 font-display text-xs tracking-[0.3em] text-gold"
            >
              CLOSE
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
