import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [petals, setPetals] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let petalId = 0;
    let lastEmit = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 6}px, ${my - 6}px, 0)`;
      }
      const now = performance.now();
      if (now - lastEmit > 60) {
        lastEmit = now;
        const id = petalId++;
        setPetals((p) => [...p.slice(-12), { id, x: mx, y: my }]);
        setTimeout(() => setPetals((p) => p.filter((pp) => pp.id !== id)), 900);
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      }
      requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);

    // Double click → petal burst
    const onDbl = (e: MouseEvent) => {
      const burst = Array.from({ length: 14 }).map((_, i) => ({
        id: petalId++ + i * 1000,
        x: e.clientX + (Math.random() - 0.5) * 30,
        y: e.clientY + (Math.random() - 0.5) * 30,
      }));
      setPetals((p) => [...p, ...burst]);
      burst.forEach((b) =>
        setTimeout(() => setPetals((p) => p.filter((pp) => pp.id !== b.id)), 1500)
      );
    };
    window.addEventListener("dblclick", onDbl);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("dblclick", onDbl);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 rounded-full bg-gold-soft mix-blend-screen"
        style={{ boxShadow: "0 0 16px var(--gold)" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border border-gold/70 mix-blend-screen"
        style={{ boxShadow: "0 0 24px rgba(255,209,102,0.4)" }}
      />
      {petals.map((p) => (
        <span
          key={p.id}
          className="pointer-events-none fixed z-[9997] text-lg"
          style={{
            left: p.x,
            top: p.y,
            animation: "petalFade 0.9s ease-out forwards",
          }}
        >
          🌸
        </span>
      ))}
      <style>{`
        @keyframes petalFade {
          0% { opacity: 1; transform: translate(-50%,-50%) scale(0.3) rotate(0); }
          100% { opacity: 0; transform: translate(-50%, -120%) scale(1) rotate(180deg); }
        }
      `}</style>
    </>
  );
}
