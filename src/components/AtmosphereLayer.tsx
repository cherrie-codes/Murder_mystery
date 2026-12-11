import { useEffect, useRef } from 'react';

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  isWarm: boolean;
}

/**
 * Renders subtle ambient floating dust motes on a lightweight 60fps canvas
 * paired with a dark film grain and radial vignette overlay.
 */
export function AtmosphereLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const moteCount = 38;
    const motes: DustMote[] = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.08 - Math.random() * 0.16,
      radius: 0.7 + Math.random() * 1.4,
      alpha: 0.08 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      isWarm: i % 7 === 0,
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const mote of motes) {
        mote.x += mote.vx + Math.sin(time * 0.0004 + mote.phase) * 0.08;
        mote.y += mote.vy;

        if (mote.y < -12) {
          mote.y = height + 12;
          mote.x = Math.random() * width;
        }
        if (mote.x < -12) mote.x = width + 12;
        if (mote.x > width + 12) mote.x = -12;

        const flicker = 0.75 + 0.25 * Math.sin(time * 0.0012 + mote.phase);
        const opacity = mote.alpha * flicker;

        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
        ctx.fillStyle = mote.isWarm
          ? `rgba(220, 38, 38, ${opacity * 0.65})`
          : `rgba(203, 213, 225, ${opacity})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
      <div className="obsidian-grain absolute inset-0 opacity-75" />
      <div className="obsidian-vignette absolute inset-0" />
    </div>
  );
}
