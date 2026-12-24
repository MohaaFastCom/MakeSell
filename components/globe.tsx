"use client";
import createGlobe from "cobe";
import { useEffect, useRef } from "react";
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const drag = useRef<number | null>(null);
  const phi = useRef(0);
  useEffect(() => {
    const c = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = c.offsetWidth, seen = true;
    const ro = new ResizeObserver(() => (w = c.offsetWidth)); ro.observe(c);
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting)); io.observe(c);
    const g = createGlobe(c, { devicePixelRatio: 2, width: w * 2, height: w * 2, phi: 0, theta: 0.3, dark: 0, diffuse: 0.4, mapSamples: 16000, mapBrightness: 4,
      baseColor: [0.55, 0.7, 1], markerColor: [0.04, 0.27, 1], glowColor: [0.8, 0.86, 1], markers: [{ location: [48.85, 2.35], size: 0.08 }, { location: [45.76, 4.83], size: 0.05 }],
      onRender: s => { if (seen && !still && drag.current === null) phi.current += 0.004; s.phi = phi.current; s.width = s.height = w * 2; } });
    return () => { g.destroy(); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="mx-auto aspect-square w-full max-w-[1100px] cursor-grab touch-pan-y"
    onPointerDown={e => (drag.current = e.clientX)} onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}
    onPointerMove={e => { if (drag.current !== null) { phi.current += (e.clientX - drag.current) / 200; drag.current = e.clientX; } }} />;
}
