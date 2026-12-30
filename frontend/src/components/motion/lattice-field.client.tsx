"use client";

/**
 * "Quantum lattice" hero field — crash-proof transparent 2D Canvas renderer.
 *
 * Renders a restrained, harmonic quantum dot lattice with drifting telemetry
 * constellation nodes and a soft cursor-reactive proximity glow over the
 * CSS `.qtrust-hero` (`bg-night` + radial glow) background.
 *
 * Why 2D Canvas (`alpha: true`) instead of WebGL1 (`alpha: false`):
 * - Zero GPU shader compilation failures or Chrome `[☹]` opaque white-screen
 *   context-loss crashes on Windows/software-rendered GPUs.
 * - Always clears to transparent (`clearRect`) so the CSS night surface and
 *   hero typography remain 100% legible under every failure mode.
 *
 * Progressive enhancement, in order: reduced motion → canvas stays mounted
 * (`aria-hidden`) without acquiring a 2D context so the CSS hero stands alone;
 * no 2D context → silent return; offscreen or hidden tab → rAF skips drawing.
 */
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface NodePoint {
  bx: number;
  by: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
}

function createNodes(count: number): NodePoint[] {
  const nodes: NodePoint[] = [];
  for (let i = 0; i < count; i += 1) {
    // Deterministic quasi-random distribution (golden-angle spiral) so SSR/client
    // look balanced without clumping.
    const a = (i + 0.5) / count;
    const angle = i * 2.399963229728653;
    const r = Math.sqrt(a) * 0.46;
    const bx = 0.5 + Math.cos(angle) * r;
    const by = 0.5 + Math.sin(angle) * r * 0.88;
    nodes.push({
      bx,
      by,
      vx: 0.012 + (i % 5) * 0.004,
      vy: 0.01 + ((i * 3) % 5) * 0.0035,
      phase: i * 1.17,
      radius: i % 4 === 0 ? 2.1 : 1.35,
    });
  }
  return nodes;
}

export function LatticeField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let dead = false;
    let visible = true;
    let raf = 0;
    let disposed = false;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let mobile = false;
    let nodes: NodePoint[] = createNodes(28);

    const mouse = { x: 0.64, y: 0.44 };
    const target = { x: 0.64, y: 0.44 };
    let hasPointer = false;
    const t0 = performance.now();

    const resize = () => {
      if (disposed) return;
      const rect = canvas.getBoundingClientRect();
      mobile = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const desiredCount = mobile ? 14 : 28;
      if (nodes.length !== desiredCount) {
        nodes = createNodes(desiredCount);
      }
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      target.x = (event.clientX - rect.left) / rect.width;
      target.y = (event.clientY - rect.top) / rect.height;
      hasPointer = true;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        dead = true;
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, width, height);
      }
    };
    motionQuery?.addEventListener?.("change", onMotionChange);

    const frame = () => {
      if (disposed || dead) return;
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden || width <= 1 || height <= 1) return;

      const t = (performance.now() - t0) / 1000;
      if (!hasPointer) {
        target.x = 0.56 + Math.cos(t * 0.28) * 0.22;
        target.y = 0.44 + Math.sin(t * 0.21) * 0.16;
      }
      mouse.x += (target.x - mouse.x) * 0.06;
      mouse.y += (target.y - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const mx = mouse.x * width;
      const my = mouse.y * height;

      // 1. Subtle pointer-following radial halo (transparent over bg-night).
      const haloRadius = Math.min(width, height) * 0.48;
      const halo = ctx.createRadialGradient(mx, my, 0, mx, my, haloRadius);
      halo.addColorStop(0, "rgba(34, 211, 238, 0.11)");
      halo.addColorStop(0.45, "rgba(13, 148, 136, 0.05)");
      halo.addColorStop(1, "rgba(2, 6, 23, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // 2. Precision quantum lattice dots with traveling harmonic wave.
      const step = mobile ? 46 : 38;
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const offsetX = (width - (cols - 1) * step) * 0.5;
      const offsetY = (height - (rows - 1) * step) * 0.5;
      const interactRadius = mobile ? 140 : 210;
      const interactRadiusSq = interactRadius * interactRadius;

      for (let r = 0; r < rows; r += 1) {
        const y = offsetY + r * step;
        const ny = y / height;
        // Soft top/bottom edge fade so hero blends seamlessly into adjacent bands.
        const edgeY = Math.min(1, ny / 0.16) * Math.min(1, (1 - ny) / 0.18);
        if (edgeY <= 0.02) continue;

        for (let c = 0; c < cols; c += 1) {
          const x = offsetX + c * step;
          const nx = x / width;

          // Keep left headline zone slightly calmer for effortless legibility.
          const hdx = (nx - 0.26) * 1.45;
          const hdy = (ny - 0.48) * 1.9;
          const textQuiet = 1 - 0.38 * Math.exp(-(hdx * hdx + hdy * hdy));

          const waveA =
            0.5 + 0.5 * Math.sin(c * 0.32 + r * 0.22 - t * 0.9 + Math.sin(r * 0.18 + t * 0.35));
          const waveB = 0.5 + 0.5 * Math.cos(-c * 0.2 + r * 0.34 - t * 0.55);
          const wave = waveA * 0.58 + waveB * 0.42;

          const dx = x - mx;
          const dy = y - my;
          const distSq = dx * dx + dy * dy;
          let glow = 0;
          let px = x;
          let py = y;
          if (distSq < interactRadiusSq) {
            const dist = Math.sqrt(distSq);
            const norm = 1 - dist / interactRadius;
            glow = norm * norm;
            if (dist > 1) {
              const push = glow * 4.5;
              px += (dx / dist) * push;
              py += (dy / dist) * push;
            }
          }

          const radius = 0.85 + wave * 0.72 + glow * 1.15;
          const alpha = (0.11 + wave * 0.22 + glow * 0.48) * edgeY * textQuiet;

          ctx.fillStyle =
            glow > 0.22
              ? `rgba(103, 232, 249, ${alpha.toFixed(3)})`
              : wave > 0.55
                ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
                : `rgba(20, 184, 166, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Drifting constellation nodes + soft harmonic edges.
      const positions = nodes.map((n) => ({
        x: (n.bx + Math.sin(t * 0.34 + n.phase) * n.vx) * width,
        y: (n.by + Math.cos(t * 0.29 + n.phase * 1.3) * n.vy) * height,
        r: n.radius,
        phase: n.phase,
      }));

      const linkDist = mobile ? 120 : 165;
      const linkDistSq = linkDist * linkDist;
      ctx.lineWidth = 0.75;

      for (let i = 0; i < positions.length; i += 1) {
        const a = positions[i];
        for (let j = i + 1; j < positions.length; j += 1) {
          const b = positions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > linkDistSq) continue;
          const prox = 1 - Math.sqrt(dSq) / linkDist;
          const midX = (a.x + b.x) * 0.5;
          const midY = (a.y + b.y) * 0.5;
          const mDist = Math.hypot(midX - mx, midY - my);
          const mBoost = mDist < interactRadius ? (1 - mDist / interactRadius) * 0.22 : 0;
          const lineAlpha = Math.min(0.32, prox * 0.14 + mBoost);
          ctx.strokeStyle = `rgba(103, 232, 249, ${lineAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (let i = 0; i < positions.length; i += 1) {
        const p = positions[i];
        const pulse = 0.55 + 0.45 * Math.sin(t * 1.2 + p.phase);
        const mDist = Math.hypot(p.x - mx, p.y - my);
        const mBoost = mDist < interactRadius ? 1 - mDist / interactRadius : 0;
        const alpha = Math.min(0.85, 0.28 + pulse * 0.24 + mBoost * 0.38);
        ctx.fillStyle = `rgba(165, 243, 252, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + mBoost * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
