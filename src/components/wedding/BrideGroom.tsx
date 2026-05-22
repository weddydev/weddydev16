import { motion } from "framer-motion";
import { useState } from "react";
import { COUPLE } from "@/lib/wedding-data";
import { SectionTitle } from "./LoveStory";

export function BrideGroom() {
  return (
    <section className="relative py-32">
      <div className="absolute inset-0 mandala-bg opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="ROYAL INVITATION" title="The Bride & Groom" />
        <p className="mx-auto mt-6 max-w-xl text-center font-body text-foreground/70">
          Tap a card to unfold the story within.
        </p>

        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <FlipCard
            person={COUPLE.bride}
            image="https://images.unsplash.com/photo-1604608672516-f1b9b1d1bdcc?w=800&q=85"
            label="THE BRIDE"
          />
          <FlipCard
            person={COUPLE.groom}
            image="https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=800&q=85"
            label="THE GROOM"
          />
        </div>
      </div>
    </section>
  );
}

function FlipCard({
  person,
  image,
  label,
}: {
  person: typeof COUPLE.bride;
  image: string;
  label: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className="group relative mx-auto h-[560px] w-full max-w-sm cursor-pointer"
      style={{ perspective: 1500 }}
      onClick={() => setFlipped((v) => !v)}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 1, ease: [0.7, 0, 0.3, 1] }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl gold-border shadow-royal"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-deep via-indigo-deep/40 to-transparent" />
          {/* Shimmer */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="shimmer absolute inset-0" />
          </div>
          {/* Corners */}
          {(["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"] as const).map((c) => (
            <span key={c} className={`absolute ${c} h-6 w-6 border border-gold/70`} />
          ))}
          <div className="absolute inset-0 flex flex-col justify-end p-8 text-center">
            <p className="font-display text-xs tracking-[0.4em] text-gold/80">{label}</p>
            <h3 className="mt-2 font-script text-6xl text-gold-grad text-shadow-gold">
              {person.name}
            </h3>
            <p className="mt-4 font-body text-sm text-foreground/70">Tap to know me ↻</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl gold-border bg-temple p-8 shadow-royal"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="absolute inset-0 mandala-bg opacity-40" />
          <div className="relative flex h-full flex-col">
            <p className="font-display text-xs tracking-[0.4em] text-gold/80">{label}</p>
            <h3 className="mt-1 font-script text-4xl text-gold-grad">{person.fullName}</h3>
            <p className="mt-4 text-base leading-relaxed text-foreground/85">{person.bio}</p>

            <div className="mt-6 space-y-3 text-sm">
              <Detail label="Family" value={person.family} />
              <Detail label="Favorite" value={person.favorite} />
            </div>

            <div className="mt-auto pt-6">
              <p className="font-display text-[10px] tracking-[0.3em] text-gold/70">FUN FACTS</p>
              <ul className="mt-3 space-y-1.5">
                {person.facts.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground/85">
                    <span className="text-gold">✦</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-[10px] tracking-[0.3em] text-gold/70">{label.toUpperCase()}</p>
      <p className="text-sm text-foreground/85">{value}</p>
    </div>
  );
}
