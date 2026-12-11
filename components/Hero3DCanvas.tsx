"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
  scale: number;
  alpha: number;
}

// Generate normalized icosahedron vertices and edges for the 3D wireframe core
function createIcosahedron(radius: number): {
  vertices: Vec3[];
  edges: [number, number][];
} {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];

  const vertices: Vec3[] = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return {
      x: (x / len) * radius,
      y: (y / len) * radius,
      z: (z / len) * radius,
    };
  });

  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dist = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (dist < radius * 1.15) {
        edges.push([i, j]);
      }
    }
  }

  return { vertices, edges };
}

function createOrbitalNodes(count: number, radius: number): Vec3[] {
  const nodes: Vec3[] = [];
  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2;
    const tilt = Math.sin(i * 1.7) * 0.45;
    nodes.push({
      x: Math.cos(theta) * radius,
      y: Math.sin(theta) * radius * tilt,
      z: Math.sin(theta) * radius,
    });
  }
  return nodes;
}

function rotatePoint(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = p.y * cosX - p.z * sinX;
  const z1 = p.y * sinX + p.z * cosX;

  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = p.x * cosY + z1 * sinY;
  const z2 = -p.x * sinY + z1 * cosY;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return { x: x3, y: y3, z: z2 };
}

function projectPoint(
  p: Vec3,
  cx: number,
  cy: number,
  fov: number
): ProjectedPoint {
  const depth = fov + p.z;
  const scale = fov / Math.max(80, depth);
  return {
    x: cx + p.x * scale,
    y: cy + p.y * scale,
    z: p.z,
    scale,
    alpha: Math.min(1, Math.max(0.18, (p.z + 180) / 340)),
  };
}

export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const rotationRef = useRef({ rx: 0.38, ry: 0.65, rz: 0.12 });
  const targetVelRef = useRef({ vx: 0.0022, vy: 0.0052 });
  const pointerRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    hoverX: 0,
    hoverY: 0,
  });
  const pausedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        setIsPaused(true);
        pausedRef.current = true;
      }
    };
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const outer = createIcosahedron(132);
    const inner = createIcosahedron(72);
    const orbit = createOrbitalNodes(28, 178);

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const scaleFactor = Math.min(width, height) / 420;
      const fov = 440;

      if (!pausedRef.current && !pointerRef.current.dragging) {
        rotationRef.current.rx += targetVelRef.current.vx;
        rotationRef.current.ry += targetVelRef.current.vy;
        targetVelRef.current.vx += (0.0022 - targetVelRef.current.vx) * 0.03;
        targetVelRef.current.vy += (0.0052 - targetVelRef.current.vy) * 0.03;
      }

      const rx = rotationRef.current.rx + pointerRef.current.hoverY * 0.25;
      const ry = rotationRef.current.ry + pointerRef.current.hoverX * 0.35;
      const rz = rotationRef.current.rz;

      const glow = ctx.createRadialGradient(
        cx,
        cy,
        10,
        cx,
        cy,
        195 * scaleFactor
      );
      glow.addColorStop(0, "rgba(139, 156, 255, 0.22)");
      glow.addColorStop(0.55, "rgba(94, 234, 212, 0.06)");
      glow.addColorStop(1, "rgba(9, 11, 16, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const projectedOrbit = orbit.map((pt, idx) => {
        const spun = rotatePoint(
          {
            x: pt.x * scaleFactor,
            y: pt.y * scaleFactor,
            z: pt.z * scaleFactor,
          },
          rx * 0.65 + 0.4,
          ry * -0.8 + idx * 0.01,
          rz + 0.3
        );
        return projectPoint(spun, cx, cy, fov);
      });

      for (let i = 0; i < projectedOrbit.length; i++) {
        const p = projectedOrbit[i];
        const next = projectedOrbit[(i + 1) % projectedOrbit.length];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = `rgba(94, 234, 212, ${0.14 * p.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 243, 252, ${0.65 * p.alpha})`;
        ctx.fill();
      }

      const outerProj = outer.vertices.map((v) => {
        const rotated = rotatePoint(
          {
            x: v.x * scaleFactor,
            y: v.y * scaleFactor,
            z: v.z * scaleFactor,
          },
          rx,
          ry,
          rz
        );
        return projectPoint(rotated, cx, cy, fov);
      });

      const innerProj = inner.vertices.map((v) => {
        const rotated = rotatePoint(
          {
            x: v.x * scaleFactor,
            y: v.y * scaleFactor,
            z: v.z * scaleFactor,
          },
          -rx * 1.35,
          -ry * 1.15,
          rz * 0.7
        );
        return projectPoint(rotated, cx, cy, fov);
      });

      const outerEdgesSorted = outer.edges
        .map(([a, b]) => ({
          a: outerProj[a],
          b: outerProj[b],
          z: (outerProj[a].z + outerProj[b].z) / 2,
        }))
        .sort((e1, e2) => e1.z - e2.z);

      for (const edge of outerEdgesSorted) {
        const avgAlpha = (edge.a.alpha + edge.b.alpha) / 2;
        ctx.beginPath();
        ctx.moveTo(edge.a.x, edge.a.y);
        ctx.lineTo(edge.b.x, edge.b.y);
        ctx.strokeStyle = `rgba(139, 156, 255, ${0.18 + avgAlpha * 0.55})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      for (let i = 0; i < outerProj.length; i++) {
        const o = outerProj[i];
        const inn = innerProj[i];
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(inn.x, inn.y);
        ctx.strokeStyle = `rgba(199, 210, 254, ${0.08 + o.alpha * 0.14})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      for (const [i, j] of inner.edges) {
        const a = innerProj[i];
        const b = innerProj[j];
        const avgAlpha = (a.alpha + b.alpha) / 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(94, 234, 212, ${0.22 + avgAlpha * 0.55})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      const allNodes = [
        ...outerProj.map((p) => ({ ...p, accent: true })),
        ...innerProj.map((p) => ({ ...p, accent: false })),
      ].sort((a, b) => a.z - b.z);

      const pulse = pausedRef.current
        ? 1
        : 0.92 + Math.sin(time * 0.0022) * 0.12;

      for (const node of allNodes) {
        const r = (node.accent ? 4.2 : 3.0) * node.scale * pulse;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = node.accent
          ? `rgba(139, 156, 255, ${0.18 * node.alpha})`
          : `rgba(94, 234, 212, ${0.2 * node.alpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = node.accent
          ? `rgba(224, 231, 255, ${0.45 + 0.55 * node.alpha})`
          : `rgba(153, 246, 228, ${0.5 + 0.5 * node.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const resetView = () => {
    rotationRef.current = { rx: 0.38, ry: 0.65, rz: 0.12 };
    targetVelRef.current = { vx: 0.0022, vy: 0.0052 };
  };

  return (
    <div
      className={
        "relative h-[340px] sm:h-[420px] w-full rounded-3xl border border-line/80 " +
        "bg-gradient-to-br from-[#121726]/90 via-[#0d111a]/95 to-[#090b10] " +
        "overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
      }
    >
      <div
        className={
          "pointer-events-none absolute inset-0 " +
          "bg-[radial-gradient(circle_at_50%_40%,rgba(139,156,255,0.14),transparent_68%)]"
        }
      />

      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D neural network polyhedron"
        className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={(e) => {
          pointerRef.current.dragging = true;
          pointerRef.current.lastX = e.clientX;
          pointerRef.current.lastY = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current.hoverX =
            ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          pointerRef.current.hoverY =
            ((e.clientY - rect.top) / rect.height - 0.5) * 2;

          if (pointerRef.current.dragging) {
            const dx = e.clientX - pointerRef.current.lastX;
            const dy = e.clientY - pointerRef.current.lastY;
            rotationRef.current.ry += dx * 0.008;
            rotationRef.current.rx += dy * 0.008;
            targetVelRef.current.vy = dx * 0.0018;
            targetVelRef.current.vx = dy * 0.0018;
            pointerRef.current.lastX = e.clientX;
            pointerRef.current.lastY = e.clientY;
          }
        }}
        onPointerUp={(e) => {
          pointerRef.current.dragging = false;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onPointerLeave={() => {
          pointerRef.current.dragging = false;
          pointerRef.current.hoverX = 0;
          pointerRef.current.hoverY = 0;
        }}
      />

      <div
        className={
          "pointer-events-none absolute top-4 left-4 right-4 " +
          "flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted"
        }
      >
        <span className="rounded-full border border-line/80 bg-[#090b10]/70 px-3 py-1 backdrop-blur-sm">
          3D Topology · Drag to Orbit
        </span>
        {prefersReducedMotion && (
          <span className="rounded-full border border-line/80 bg-[#090b10]/70 px-2.5 py-1 text-[10px]">
            Reduced motion
          </span>
        )}
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
        <div className="pointer-events-none text-xs text-muted/90">
          <span className="text-accent font-medium">Backend</span>
          {" · "}
          <span className="text-teal-300 font-medium">AI Systems</span>
          {" · "}
          <span>InfoSec</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetView}
            title="Reset 3D orientation"
            aria-label="Reset 3D orientation"
            className={
              "rounded-full border border-line bg-[#090b10]/80 p-2 text-muted " +
              "hover:text-white hover:border-accent transition-colors backdrop-blur-sm " +
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            }
          >
            <RotateCcw size={13} />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className={
              "inline-flex items-center gap-1.5 rounded-full border border-line " +
              "bg-[#090b10]/80 px-3 py-1.5 text-xs text-muted hover:text-white " +
              "hover:border-accent transition-colors backdrop-blur-sm " +
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            }
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? "Play 3D" : "Pause 3D"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
