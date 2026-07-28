import { memo, useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { EDGES, NODES } from "./topologyStatic";

const PRIMARY_IDS = new Set([
  "client",
  "flutter",
  "rn",
  "gateway",
  "api",
  "auth",
  "products",
  "repo",
  "cache",
  "sqlite",
  "firebase",
  "sync",
]);

const LABEL_PRIORITY = new Set([
  "client",
  "api",
  "auth",
  "products",
  "repo",
  "cache",
  "sqlite",
  "firebase",
  "sync",
  "flutter",
  "rn",
]);

/**
 * Step 1 — full-screen canvas behind the site (unchanged).
 * Step 2 — static hand-designed engineering topology. No animation.
 */
export const SystemBlueprint = memo(function SystemBlueprint() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Safe frame — keeps graph behind content, not under rail/header edge
      const padX = width * 0.1;
      const padY = height * 0.1;
      const fw = width - padX * 2;
      const fh = height - padY * 2;
      // Keep the hero breathing: shift density lower and slightly right.
      const focalX = padX + fw * 0.6;
      const focalY = padY + fh * 0.66;
      const maxDist = Math.hypot(fw * 0.56, fh * 0.64);

      const falloffAt = (x, y) => {
        const d = Math.hypot(x - focalX, y - focalY);
        const n = Math.min(1, d / maxDist);
        // Dense center, quiet corners
        return 1 - n * 0.72;
      };

      const heroExclusion = (x, y) => {
        // Keep ~30–40% around hero relatively open.
        const hx = padX + fw * 0.48;
        const hy = padY + fh * 0.23;
        const rx = fw * 0.26;
        const ry = fh * 0.18;
        const nx = (x - hx) / rx;
        const ny = (y - hy) / ry;
        const inside = nx * nx + ny * ny;
        if (inside >= 1) return 1;
        // Reduce visibility in the hero pocket without killing it entirely.
        return 0.45 + inside * 0.55;
      };

      const nodeAlpha = (id, x, y) => {
        const base = PRIMARY_IDS.has(id) ? 1 : 0.72;
        return base * falloffAt(x, y) * heroExclusion(x, y);
      };

      const edgeAlpha = (a, b) => {
        const primary = PRIMARY_IDS.has(a) && PRIMARY_IDS.has(b);
        const na = pos.get(a);
        const nb = pos.get(b);
        const mx = (na.x + nb.x) * 0.5;
        const my = (na.y + nb.y) * 0.5;
        const depth = falloffAt(mx, my) * heroExclusion(mx, my);
        return (primary ? 1 : 0.58) * depth;
      };

      const pos = new Map();
      NODES.forEach((n) => {
        pos.set(n.id, {
          x: padX + n.x * fw,
          y: padY + n.y * fh,
          label: n.label,
        });
      });

      // Construction guides — faint open lines only
      ctx.lineWidth = 1;
      [
        [0.18, 0.12, 0.34, 0.12],
        [0.66, 0.12, 0.82, 0.12],
        [0.16, 0.3, 0.16, 0.72],
        [0.84, 0.3, 0.84, 0.72],
        [0.28, 0.9, 0.72, 0.9],
      ].forEach(([x1, y1, x2, y2]) => {
        const ax = padX + x1 * fw;
        const ay = padY + y1 * fh;
        const bx = padX + x2 * fw;
        const by = padY + y2 * fh;
        const alpha = 0.75 * falloffAt((ax + bx) * 0.5, (ay + by) * 0.5);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 * alpha})`;
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      });

      // Thin 1px connections with hierarchy
      ctx.lineWidth = 1;
      EDGES.forEach(([a, b]) => {
        const na = pos.get(a);
        const nb = pos.get(b);
        if (!na || !nb) return;
        const alpha = edgeAlpha(a, b);
        const primary = PRIMARY_IDS.has(a) && PRIMARY_IDS.has(b);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(primary ? 0.1 : 0.06) * alpha})`;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();
      });

      // Small node circles (2.5px) + quiet labels
      ctx.font = "8px 'IBM Plex Mono', monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      pos.forEach((n, id) => {
        const alpha = nodeAlpha(id, n.x, n.y);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${0.14 * alpha})`;
        ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        const labelAlpha = alpha * (LABEL_PRIORITY.has(id) ? 0.72 : 0.52);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.05 * labelAlpha})`;
        ctx.fillText(n.label, n.x + 6, n.y);
      });
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
});
