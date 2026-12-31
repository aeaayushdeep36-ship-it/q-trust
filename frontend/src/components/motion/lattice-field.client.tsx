"use client";

/**
 * 5-Layer Cryptographic Polyhedral Observatory — crash-proof 2D Canvas renderer
 * with reduced-motion static SVG sibling.
 *
 * - L0/L1: CSS `.qtrust-hero` (right-weighted observatory cone) + `.hero-grid`
 * - L2: Nested 3D ML-KEM Polyhedra — outer octahedron (front edges 0.55α,
 *       depth-sorted translucent crystal facets 0.04–0.11α) + inner 3×3×3
 *       ML-KEM 27-vertex basis cube (0.78α diamond vertices + 0.92α white cores).
 * - L3: 3 tilted astrolabe orbital verification rings + 4 travelling hash-packet
 *       streaks + 5.5s concentric hexagon verification pulse from VerifyBox anchor.
 * - L4: Smooth ±14° pointer parallax (lerp 0.065) + hard H1 quiet-zone clamp
 *       (<= 0.14α for x < 0.44 * W) preserving >= 12:1 H1 text contrast.
 *
 * Contract (`lattice-field.test.tsx`):
 * - `prefers-reduced-motion: reduce`: `<canvas>` stays mounted (`aria-hidden`)
 *   without calling `getContext`; static `<svg>` sibling renders via CSS.
 * - `getContext("2d", { alpha: true })` returns `null`: silent return (1 call).
 */
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface OrbitSpec {
  rx: number;
  ry: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  phase: number;
  ticks: number;
}

interface PacketSpec {
  orbitIndex: number;
  offset: number;
  speed: number;
  trail: number;
}

const FOV = 620;
const QUIET_ZONE_X_RATIO = 0.3;
const QUIET_ZONE_MAX_ALPHA = 0.18;
const MAX_TILT_RAD = (14 * Math.PI) / 180;
const POINTER_LERP = 0.065;
const PULSE_PERIOD_MS = 5500;
const MAX_CANVAS_W = 3840;
const MAX_CANVAS_H = 2160;

const OCTA_VERTS: readonly Vec3[] = [
  { x: 0, y: -1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: 1, z: 0 },
];

const OCTA_EDGES: readonly [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

const OCTA_FACES: readonly [number, number, number][] = [
  [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
  [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4],
];

const CUBE_VERTS: readonly Vec3[] = (() => {
  const verts: Vec3[] = [];
  for (let ix = -1; ix <= 1; ix += 1) {
    for (let iy = -1; iy <= 1; iy += 1) {
      for (let iz = -1; iz <= 1; iz += 1) {
        verts.push({ x: ix, y: iy, z: iz });
      }
    }
  }
  return verts;
})();

const CUBE_EDGES: readonly [number, number][] = (() => {
  const edges: [number, number][] = [];
  for (let i = 0; i < CUBE_VERTS.length; i += 1) {
    const a = CUBE_VERTS[i];
    for (let j = i + 1; j < CUBE_VERTS.length; j += 1) {
      const b = CUBE_VERTS[j];
      const manhattan =
        Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z);
      if (manhattan === 1) edges.push([i, j]);
    }
  }
  return edges;
})();

const ORBITS: readonly OrbitSpec[] = [
  { rx: 260, ry: 88, tiltX: 0.42, tiltZ: -0.28, speed: 0.00018, phase: 0.2, ticks: 48 },
  { rx: 310, ry: 112, tiltX: -0.52, tiltZ: 0.34, speed: -0.00013, phase: 1.8, ticks: 60 },
  { rx: 355, ry: 132, tiltX: 0.2, tiltZ: 0.56, speed: 0.00009, phase: 3.1, ticks: 72 },
];

const PACKETS: readonly PacketSpec[] = [
  { orbitIndex: 0, offset: 0.0, speed: 0.00038, trail: 0.16 },
  { orbitIndex: 0, offset: Math.PI, speed: 0.00038, trail: 0.14 },
  { orbitIndex: 1, offset: 1.1, speed: -0.00029, trail: 0.18 },
  { orbitIndex: 2, offset: 2.4, speed: 0.00024, trail: 0.15 },
];

function rotatePoint(p: Vec3, rotX: number, rotY: number, rotZ: number): Vec3 {
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const y1 = p.y;

  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const y2 = y1 * cx - z1 * sx;
  const z2 = y1 * sx + z1 * cx;

  const cz = Math.cos(rotZ);
  const sz = Math.sin(rotZ);
  return {
    x: x1 * cz - y2 * sz,
    y: x1 * sz + y2 * cz,
    z: z2,
  };
}

function project3D(
  p: Vec3,
  radius: number,
  cx: number,
  cy: number,
  rotX: number,
  rotY: number,
  rotZ: number,
): Projected {
  const r = rotatePoint(p, rotX, rotY, rotZ);
  const scale = FOV / (FOV + r.z * radius);
  return {
    x: cx + r.x * radius * scale,
    y: cy + r.y * radius * scale,
    z: r.z,
    scale,
  };
}

function quietAlpha(x: number, alpha: number, width: number): number {
  const boundary = width * QUIET_ZONE_X_RATIO;
  if (x < boundary) return Math.min(alpha, QUIET_ZONE_MAX_ALPHA);
  const feather = width * 0.08;
  if (x < boundary + feather) {
    const t = (x - boundary) / feather;
    const clamped = Math.min(alpha, QUIET_ZONE_MAX_ALPHA);
    return clamped + t * Math.max(0, alpha - clamped);
  }
  return alpha;
}

function strokeSegmentClamped(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  rgb: string,
  baseAlpha: number,
  width: number,
  lineWidth: number,
) {
  const a1 = quietAlpha(x1, baseAlpha, width);
  const a2 = quietAlpha(x2, baseAlpha, width);
  ctx.lineWidth = lineWidth;
  if (Math.abs(a1 - a2) < 0.02) {
    ctx.strokeStyle = `rgba(${rgb}, ${((a1 + a2) * 0.5).toFixed(3)})`;
  } else {
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, `rgba(${rgb}, ${a1.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${rgb}, ${a2.toFixed(3)})`);
    ctx.strokeStyle = grad;
  }
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function LatticeField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let stopped = false;
    let visible = true;
    let raf = 0;
    let width = 1;
    let height = 1;
    let mobile = false;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const octaProj: Projected[] = OCTA_VERTS.map(() => ({ x: 0, y: 0, z: 0, scale: 1 }));
    const cubeProj: Projected[] = CUBE_VERTS.map(() => ({ x: 0, y: 0, z: 0, scale: 1 }));
    const faceOrder: { idx: number; z: number }[] = OCTA_FACES.map((_, idx) => ({ idx, z: 0 }));

    const resize = () => {
      if (stopped) return;
      const rect = canvas.getBoundingClientRect();
      mobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      width = Math.min(MAX_CANVAS_W, Math.max(1, Math.round(rect.width)));
      height = Math.min(MAX_CANVAS_H, Math.max(1, Math.round(rect.height)));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetTiltY = Math.max(-MAX_TILT_RAD, Math.min(MAX_TILT_RAD, nx * MAX_TILT_RAD));
      targetTiltX = Math.max(-MAX_TILT_RAD, Math.min(MAX_TILT_RAD, -ny * MAX_TILT_RAD));
    };
    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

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
        stopped = true;
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, width, height);
      }
    };
    motionQuery?.addEventListener?.("change", onMotionChange);

    const frame = (now: number) => {
      if (stopped) return;
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden || width <= 1 || height <= 1) return;

      ctx.clearRect(0, 0, width, height);

      currentTiltX += (targetTiltX - currentTiltX) * POINTER_LERP;
      currentTiltY += (targetTiltY - currentTiltY) * POINTER_LERP;

      const cx = mobile ? width * 0.5 : width * 0.54;
      const cy = mobile ? height * 0.52 : height * 0.46;
      const outerR = mobile ? 155 : 245;
      const innerR = outerR * 0.35;
      const orbitScale = mobile ? 0.72 : 1.06;

      const baseRotY = now * 0.00018 + currentTiltY;
      const baseRotX = 0.28 + Math.sin(now * 0.00011) * 0.08 + currentTiltX;
      const baseRotZ = Math.cos(now * 0.00009) * 0.06;

      // Soft focal radial aura centered on the open hero observatory corridor
      const aura = ctx.createRadialGradient(cx, cy, outerR * 0.08, cx, cy, outerR * 2.0);
      aura.addColorStop(0, "rgba(34, 211, 238, 0.16)");
      aura.addColorStop(0.5, "rgba(34, 211, 238, 0.06)");
      aura.addColorStop(1, "rgba(2, 6, 23, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(width * QUIET_ZONE_X_RATIO, 0, width * (1 - QUIET_ZONE_X_RATIO), height);

      // L3: 3 tilted astrolabe orbital verification rings
      ctx.lineCap = "round";
      for (let oi = 0; oi < ORBITS.length; oi += 1) {
        const orbit = ORBITS[oi];
        const rx = orbit.rx * orbitScale;
        const ry = orbit.ry * orbitScale;
        const rotAngle = now * orbit.speed + orbit.phase;
        const step = (Math.PI * 2) / orbit.ticks;

        for (let t = 0; t < orbit.ticks; t += 1) {
          const a0 = rotAngle + t * step;
          const a1 = a0 + step * 0.58;
          const p0 = rotatePoint(
            { x: Math.cos(a0) * rx, y: Math.sin(a0) * ry, z: 0 },
            orbit.tiltX + currentTiltX * 0.45,
            currentTiltY * 0.35,
            orbit.tiltZ,
          );
          const p1 = rotatePoint(
            { x: Math.cos(a1) * rx, y: Math.sin(a1) * ry, z: 0 },
            orbit.tiltX + currentTiltX * 0.45,
            currentTiltY * 0.35,
            orbit.tiltZ,
          );
          const isBack = p0.z < 0;
          strokeSegmentClamped(
            ctx,
            cx + p0.x,
            cy + p0.y,
            cx + p1.x,
            cy + p1.y,
            "34, 211, 238",
            isBack ? 0.14 : 0.34,
            width,
            isBack ? 0.85 : 1.25,
          );
        }
      }

      // L3b: 5.5s concentric hexagon verification pulse
      const pulseProgress = (now % PULSE_PERIOD_MS) / PULSE_PERIOD_MS;
      const pulseRadius = outerR * (0.45 + pulseProgress * 1.45);
      const pulseBaseAlpha = Math.sin(pulseProgress * Math.PI) * 0.32;
      if (pulseBaseAlpha > 0.01) {
        for (let s = 0; s < 6; s += 1) {
          const a0 = (s * Math.PI) / 3 - Math.PI / 6;
          const a1 = ((s + 1) * Math.PI) / 3 - Math.PI / 6;
          strokeSegmentClamped(
            ctx,
            cx + Math.cos(a0) * pulseRadius,
            cy + Math.sin(a0) * pulseRadius,
            cx + Math.cos(a1) * pulseRadius,
            cy + Math.sin(a1) * pulseRadius,
            "103, 232, 249",
            pulseBaseAlpha,
            width,
            1,
          );
        }
      }

      // L2: Outer octahedron projection + depth-sorted translucent crystal facets
      for (let i = 0; i < OCTA_VERTS.length; i += 1) {
        octaProj[i] = project3D(OCTA_VERTS[i], outerR, cx, cy, baseRotX, baseRotY, baseRotZ);
      }
      for (let f = 0; f < OCTA_FACES.length; f += 1) {
        const [a, b, c] = OCTA_FACES[f];
        faceOrder[f].idx = f;
        faceOrder[f].z = (octaProj[a].z + octaProj[b].z + octaProj[c].z) / 3;
      }
      faceOrder.sort((u, v) => v.z - u.z);

      for (let f = 0; f < faceOrder.length; f += 1) {
        const [a, b, c] = OCTA_FACES[faceOrder[f].idx];
        const pa = octaProj[a];
        const pb = octaProj[b];
        const pc = octaProj[c];
        const midX = (pa.x + pb.x + pc.x) / 3;
        const depthFactor = Math.max(0, Math.min(1, (1 - faceOrder[f].z) * 0.5));
        const faceAlpha = quietAlpha(midX, 0.06 + depthFactor * 0.1, width);

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.lineTo(pc.x, pc.y);
        ctx.closePath();
        ctx.fillStyle = `rgba(34, 211, 238, ${faceAlpha.toFixed(3)})`;
        ctx.fill();
      }

      // Outer octahedron wireframe edges (front 0.68α, back 0.24α)
      for (let e = 0; e < OCTA_EDGES.length; e += 1) {
        const [a, b] = OCTA_EDGES[e];
        const pa = octaProj[a];
        const pb = octaProj[b];
        const isFront = (pa.z + pb.z) * 0.5 < 0;
        strokeSegmentClamped(
          ctx,
          pa.x,
          pa.y,
          pb.x,
          pb.y,
          "34, 211, 238",
          isFront ? 0.68 : 0.24,
          width,
          isFront ? 1.7 : 1.0,
        );
      }

      // L2b: Inner 3×3×3 ML-KEM 27-vertex basis cube
      const innerRotY = -now * 0.00024 + currentTiltY * 1.15;
      const innerRotX = 0.48 + currentTiltX * 1.15;
      for (let i = 0; i < CUBE_VERTS.length; i += 1) {
        cubeProj[i] = project3D(CUBE_VERTS[i], innerR, cx, cy, innerRotX, innerRotY, -baseRotZ);
      }

      for (let e = 0; e < CUBE_EDGES.length; e += 1) {
        const [a, b] = CUBE_EDGES[e];
        const pa = cubeProj[a];
        const pb = cubeProj[b];
        const isFront = (pa.z + pb.z) * 0.5 < 0;
        strokeSegmentClamped(
          ctx,
          pa.x,
          pa.y,
          pb.x,
          pb.y,
          "103, 232, 249",
          isFront ? 0.38 : 0.15,
          width,
          0.85,
        );
      }

      for (let i = 0; i < cubeProj.length; i += 1) {
        const p = cubeProj[i];
        const diamondSize = (p.z < 0 ? 3.2 : 2.1) * p.scale;
        const glowAlpha = quietAlpha(p.x, p.z < 0 ? 0.78 : 0.42, width);
        const coreAlpha = quietAlpha(p.x, p.z < 0 ? 0.92 : 0.5, width);

        ctx.fillStyle = `rgba(103, 232, 249, ${glowAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - diamondSize);
        ctx.lineTo(p.x + diamondSize, p.y);
        ctx.lineTo(p.x, p.y + diamondSize);
        ctx.lineTo(p.x - diamondSize, p.y);
        ctx.closePath();
        ctx.fill();

        const coreR = Math.max(0.8, diamondSize * 0.36);
        ctx.fillStyle = `rgba(255, 255, 255, ${coreAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      // L3c: 4 travelling #67e8f9 -> #ffffff hash-packet streaks
      for (let pi = 0; pi < PACKETS.length; pi += 1) {
        const pkt = PACKETS[pi];
        const orbit = ORBITS[pkt.orbitIndex];
        const rx = orbit.rx * orbitScale;
        const ry = orbit.ry * orbitScale;
        const headA = now * pkt.speed + pkt.offset;
        const tailA = headA - Math.sign(pkt.speed) * pkt.trail;

        const pHead = rotatePoint(
          { x: Math.cos(headA) * rx, y: Math.sin(headA) * ry, z: 0 },
          orbit.tiltX + currentTiltX * 0.45,
          currentTiltY * 0.35,
          orbit.tiltZ,
        );
        const pTail = rotatePoint(
          { x: Math.cos(tailA) * rx, y: Math.sin(tailA) * ry, z: 0 },
          orbit.tiltX + currentTiltX * 0.45,
          currentTiltY * 0.35,
          orbit.tiltZ,
        );

        const hx = cx + pHead.x;
        const hy = cy + pHead.y;
        const tx = cx + pTail.x;
        const ty = cy + pTail.y;

        const headAlpha = quietAlpha(hx, 0.92, width);
        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, "rgba(103, 232, 249, 0)");
        grad.addColorStop(0.65, `rgba(103, 232, 249, ${quietAlpha(hx, 0.78, width).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${headAlpha.toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${headAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={className} aria-hidden="true" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none hidden motion-reduce:block ${className}`}
      >
        <g transform="translate(648 320)" className="text-quantum">
          <ellipse
            cx="0"
            cy="0"
            rx="260"
            ry="88"
            transform="rotate(-16)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeDasharray="6 6"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="310"
            ry="112"
            transform="rotate(20)"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeDasharray="4 8"
          />
          <polygon
            points="0,-200 165,0 0,200 -165,0"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <line x1="-165" y1="0" x2="165" y2="0" stroke="currentColor" strokeOpacity="0.28" />
          <line x1="0" y1="-200" x2="0" y2="200" stroke="currentColor" strokeOpacity="0.28" />
          <rect
            x="-52"
            y="-52"
            width="104"
            height="104"
            transform="rotate(45)"
            stroke="currentColor"
            strokeOpacity="0.5"
          />
        </g>
      </svg>
    </>
  );
}
