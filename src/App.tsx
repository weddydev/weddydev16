import { useState } from "react";
import { AudioToggle } from "@/components/wedding/AudioToggle";
import { Blessings } from "@/components/wedding/Blessings";
import { BrideGroom } from "@/components/wedding/BrideGroom";
import { Countdown } from "@/components/wedding/Countdown";
import { CustomCursor } from "@/components/wedding/CustomCursor";
import { Events } from "@/components/wedding/Events";
import { Finale } from "@/components/wedding/Finale";
import { Gallery } from "@/components/wedding/Gallery";
import { Hero } from "@/components/wedding/Hero";
import { LoveStory } from "@/components/wedding/LoveStory";
import { PalaceGate } from "@/components/wedding/PalaceGate";
import { RSVP } from "@/components/wedding/RSVP";
import { ScrollThread } from "@/components/wedding/ScrollThread";
import { SmoothScroll } from "@/components/wedding/SmoothScroll";
import { Venue } from "@/components/wedding/Venue";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <AudioToggle />
      <ScrollThread />
      <PalaceGate onEnter={() => setEntered(true)} />
      {entered && (
        <main>
          <Hero />
          <LoveStory />
          <BrideGroom />
          <Events />
          <Venue />
          <Gallery />
          <RSVP />
          <section id="blessings">
            <Blessings />
          </section>
          <Countdown />
          <Finale />
          <footer className="border-t border-gold/20 py-12 text-center font-display text-xs tracking-[0.4em] text-gold/60">
            ✦ VEER &amp; ANAYA · 14 · 12 · 2026 ✦
          </footer>
        </main>
      )}
    </>
  );
}