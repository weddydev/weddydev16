import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { COUPLE } from "@/lib/wedding-data";
import { Particles } from "./Particles";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const revealedRef = useRef(false);

  const paintOverlay = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#1a103d");
    grad.addColorStop(0.5, "#4a0e1f");
    grad.addColorStop(1, "#1a103d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(255,209,102,${Math.random() * 0.6})`;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "destination-out";
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastX = 0;
    let lastY = 0;
    let drawing = false;
    let sampleCounter = 0;

    const resize = () => {
      const cssW = canvas.offsetWidth;
      const cssH = canvas.offsetHeight;
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintOverlay(ctx, cssW, cssH);
    };
    resize();
    window.addEventListener("resize", resize);

    // Scratch radius scales with canvas — larger touch target on mobile
    const radius = () => Math.max(28, Math.min(canvas.offsetWidth, canvas.offsetHeight) * 0.09);

    const dot = (x: number, y: number) => {
      const r = radius();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const stroke = (x1: number, y1: number, x2: number, y2: number) => {
      const r = radius();
      ctx.lineWidth = r * 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const sampleProgress = () => {
      if (revealedRef.current) return;
      const w = canvas.width;
      const h = canvas.height;
      try {
        const data = ctx.getImageData(0, 0, w, h).data;
        let clear = 0;
        const step = 400;
        let total = 0;
        for (let i = 3; i < data.length; i += step) {
          if (data[i] < 50) clear++;
          total++;
        }
        const pct = clear / total;
        setProgress(pct);
        if (pct > 0.5) {
          revealedRef.current = true;
          setRevealed(true);
        }
      } catch { /* ignore */ }
    };

    const getPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      drawing = true;
      try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      const p = getPos(e);
      lastX = p.x; lastY = p.y;
      dot(p.x, p.y);
    };

    const onMove = (e: PointerEvent) => {
      if (!drawing) return;
      e.preventDefault();
      // Use coalesced events on mobile for smoother strokes
      const events = (e.getCoalescedEvents && e.getCoalescedEvents()) || [e];
      for (const ev of events) {
        const p = getPos(ev as PointerEvent);
        stroke(lastX, lastY, p.x, p.y);
        lastX = p.x; lastY = p.y;
      }
      sampleCounter++;
      if (sampleCounter % 6 === 0) sampleProgress();
    };

    const onUp = (e: PointerEvent) => {
      drawing = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
      sampleProgress();
    };

    // Prevent page scroll when scratching on touch
    const blockTouch = (e: TouchEvent) => { if (drawing) e.preventDefault(); };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("touchmove", blockTouch, { passive: false });

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("touchmove", blockTouch);
    };
  }, [paintOverlay]);

  const revealAll = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    revealedRef.current = true;
    setRevealed(true);
    setProgress(1);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-temple">
      <Particles mode="embers" density={70} />

      <div className="pointer-events-none absolute right-[8%] top-[10%] h-32 w-32 sm:h-48 sm:w-48 rounded-full bg-gold-soft/80 blur-2xl" />
      <div className="pointer-events-none absolute right-[10%] top-[12%] h-24 w-24 sm:h-36 sm:w-36 rounded-full bg-gold-soft/90 shadow-glow" />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64"
        style={{ background: "linear-gradient(180deg, transparent 0%, rgba(9,11,26,0.9) 100%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-xs sm:text-sm tracking-[0.5em] text-gold/80"
        >
          ✦ SCRATCH TO REVEAL YOUR DESTINY ✦
        </motion.p>

        <div className="relative mx-auto mt-10 aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] gold-border shadow-royal sm:aspect-[5/6] sm:max-w-lg">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=1200&q=85')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-deep/80 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-2 ring-gold/40 animate-glow-pulse" />

          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full touch-none select-none cursor-grab active:cursor-grabbing"
            style={{
              opacity: revealed ? 0 : 1,
              transition: "opacity 1.2s ease-out",
              touchAction: "none",
              WebkitUserSelect: "none",
            }}
            aria-label="Scratch area — drag or swipe to reveal"
          />

          {!revealed && (
            <>
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <p className="font-script text-3xl sm:text-4xl text-gold/90 text-shadow-gold animate-pulse">
                    ✨ swipe to reveal ✨
                  </p>
                  <p className="mt-2 font-display text-[10px] tracking-[0.3em] text-gold/70 sm:hidden">
                    USE YOUR FINGER
                  </p>
                </div>
              </div>

              {/* Progress + tap-to-reveal fallback for mobile */}
              <div className="absolute inset-x-4 bottom-4 z-10 flex flex-col items-center gap-2">
                <div className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-indigo-deep/60">
                  <div
                    className="h-full bg-gold-grad transition-[width] duration-200"
                    style={{ width: `${Math.min(100, Math.round(progress * 200))}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={revealAll}
                  className="pointer-events-auto rounded-full glass px-4 py-2 font-display text-[10px] tracking-[0.3em] text-gold hover:text-gold-soft transition"
                >
                  TAP TO REVEAL ALL ✨
                </button>
              </div>
            </>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed || progress > 0.2 ? 1 : 0.3 }}
          transition={{ duration: 1.2 }}
          className="mt-10"
        >
          <h1 className="font-script text-6xl sm:text-8xl text-gold-grad text-shadow-gold leading-none">
            {COUPLE.bride.name} <span className="text-rose">❤</span> {COUPLE.groom.name}
          </h1>
          <p className="mt-6 font-display text-lg sm:text-xl tracking-[0.2em] text-gold-soft">
            {COUPLE.tagline}
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-gold/80 sm:flex-row sm:justify-center sm:gap-8">
            <span className="font-display tracking-[0.3em] text-sm">{COUPLE.dateDisplay.toUpperCase()}</span>
            <span className="hidden sm:inline text-gold/40">✦</span>
            <span className="font-display tracking-[0.3em] text-sm">{COUPLE.venueShort.toUpperCase()}</span>
          </div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16 inline-block font-display text-xs tracking-[0.4em] text-gold/70"
          >
            SCROLL TO BEGIN THE CELEBRATION ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
