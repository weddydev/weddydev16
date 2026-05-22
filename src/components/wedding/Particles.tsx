import { useEffect, useRef } from "react";

type Mode = "petals" | "embers" | "stars";

export function Particles({ mode = "embers", density = 50 }: { mode?: Mode; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth * devicePixelRatio);
    let h = (canvas.height = canvas.offsetHeight * devicePixelRatio);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    window.addEventListener("resize", onResize);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; hue: number };
    const particles: P[] = Array.from({ length: density }).map(() => spawn());

    function spawn(): P {
      const hue = mode === "petals" ? 340 + Math.random() * 30 : mode === "stars" ? 50 : 30 + Math.random() * 30;
      return {
        x: Math.random() * w,
        y: mode === "embers" ? h + Math.random() * 100 : Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: mode === "embers" ? -0.3 - Math.random() * 0.8 : 0.1 + Math.random() * 0.4,
        r: 1 + Math.random() * 2.5,
        a: 0.4 + Math.random() * 0.6,
        hue,
      };
    }

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx * devicePixelRatio;
        p.y += p.vy * devicePixelRatio;
        if (p.y < -10 || p.y > h + 10 || p.x < -10 || p.x > w + 10) Object.assign(p, spawn(), { y: mode === "embers" ? h + 10 : -10 });
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 8);
        grad.addColorStop(0, `hsla(${p.hue},90%,70%,${p.a})`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 8, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [mode, density]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />;
}
