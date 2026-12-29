"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/MotionPrimitives";

type SphereMode = "sphere" | "half-sphere";

interface TechCard {
  name: string;
  bg: string;
  fg: string;
  icon:
    | "html"
    | "css"
    | "js"
    | "ts"
    | "react"
    | "next"
    | "tailwind"
    | "node"
    | "express"
    | "php"
    | "mysql"
    | "sqlite"
    | "electron"
    | "seo"
    | "meta"
    | "google";
}

const techCards: TechCard[] = [
  { name: "HTML5", bg: "#E44D26", fg: "#F6F5F0", icon: "html" },
  { name: "CSS3", bg: "#264DE4", fg: "#F6F5F0", icon: "css" },
  { name: "JavaScript", bg: "#F7DF1E", fg: "#141517", icon: "js" },
  { name: "TypeScript", bg: "#3178C6", fg: "#F6F5F0", icon: "ts" },
  { name: "React", bg: "#0E2A38", fg: "#F6F5F0", icon: "react" },
  { name: "Next.js", bg: "#1E2024", fg: "#F6F5F0", icon: "next" },
  { name: "Tailwind CSS", bg: "#0F3443", fg: "#F6F5F0", icon: "tailwind" },
  { name: "Node.js", bg: "#1F3D24", fg: "#F6F5F0", icon: "node" },
  { name: "Express.js", bg: "#27272A", fg: "#F6F5F0", icon: "express" },
  { name: "PHP", bg: "#4F5B93", fg: "#F6F5F0", icon: "php" },
  { name: "MySQL", bg: "#00546B", fg: "#F6F5F0", icon: "mysql" },
  { name: "SQLite", bg: "#0A3D62", fg: "#F6F5F0", icon: "sqlite" },
  { name: "Electron.js", bg: "#1B2838", fg: "#F6F5F0", icon: "electron" },
  { name: "SEO", bg: "#0F523A", fg: "#F6F5F0", icon: "seo" },
  { name: "Meta Ads", bg: "#0668E1", fg: "#F6F5F0", icon: "meta" },
  { name: "Google Ads", bg: "#C8552E", fg: "#F6F5F0", icon: "google" },
];

function TechLogo({ icon, color }: { icon: TechCard["icon"]; color: string }) {
  const boxBg =
    color === "#F6F5F0"
      ? "rgba(255,255,255,0.14)"
      : "rgba(0,0,0,0.14)";

  const renderSvg = () => {
    switch (icon) {
      case "html":
        return (
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
            <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4zm12.8 5.2H9.4l.2 2.4h7l-.6 6.2-4 1.1-4-1.1-.3-3h2.2l.1 1.4 2 .5 2-.5.2-2.4H7.5L7 6h9.9l-.1 2.2z" />
          </svg>
        );
      case "css":
        return (
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
            <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4zm12.7 5.2l-.2 2.2H9.6l.2 2.2h6.5l-.5 5.4-3.8 1-3.8-1-.3-2.9h2.2l.1 1.3 1.8.5 1.8-.5.2-2H7.7L7.1 6h9.8l-.2 2.2z" />
          </svg>
        );
      case "js":
        return <span className="font-mono text-xl font-black sm:text-2xl">JS</span>;
      case "ts":
        return <span className="font-mono text-xl font-black sm:text-2xl">TS</span>;
      case "react":
      case "electron":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-8 w-8 sm:h-9 sm:w-9"
          >
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(120 12 12)"
            />
          </svg>
        );
      case "next":
        return (
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
            <path d="M12 2a10 10 0 1 0 6.3 17.8L9.6 8.2V16H8V6.5h1.8l8.8 11.7A10 10 0 0 0 12 2Zm3.8 10.7L14 10.4V6.5h1.8v6.2Z" />
          </svg>
        );
      case "tailwind":
        return (
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
            <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6Zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12Z" />
          </svg>
        );
      case "node":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-7 w-7 sm:h-8 sm:w-8"
          >
            <path d="M12 2 20 6.5v11L12 22l-8-4.5v-11L12 2Z" />
            <path d="M9 15V9l6 6V9" />
          </svg>
        );
      case "express":
        return <span className="font-mono text-lg font-bold sm:text-xl">ex</span>;
      case "php":
        return <span className="font-mono text-base font-black italic sm:text-lg">php</span>;
      case "mysql":
      case "sqlite":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            className="h-7 w-7 sm:h-8 sm:w-8"
          >
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
            <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
          </svg>
        );
      case "seo":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-7 w-7 sm:h-8 sm:w-8"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
            <path d="M8.5 12.5 10.5 10l2 1.5 2-2.5" />
          </svg>
        );
      case "meta":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-7 w-7 sm:h-8 sm:w-8"
          >
            <path d="M7.5 16.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c2.2 0 3.6 1.8 4.5 4.5.9 2.7 2.3 4.5 4.5 4.5 2.5 0 4.5-2 4.5-4.5s-2-4.5-4.5-4.5c-2.2 0-3.6 1.8-4.5 4.5-.9 2.7-2.3 4.5-4.5 4.5Z" />
          </svg>
        );
      case "google":
        return (
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
            <path d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4A9.6 9.6 0 0 0 2.4 12 9.6 9.6 0 0 0 12 21.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12Z" />
          </svg>
        );
    }
  };

  return (
    <div
      className="flex h-9 w-9 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl"
      style={{ backgroundColor: boxBg, color }}
    >
      {renderSvg()}
    </div>
  );
}

function shuffleOrder(length: number): number[] {
  const arr = Array.from({ length }, (_, idx) => idx);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
}

function computeSpherePositions(
  order: number[],
  time: number,
  sphereRadius: number,
  minDistance: number
): SpherePoint[] {
  const total = order.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  const pts = order.map((slot, i) => {
    const baseY = 1 - (slot / (total - 1)) * 2;
    const baseTheta = goldenAngle * slot;

    // Gentle independent organic float per card
    const driftY = Math.sin(time * 0.7 + i * 1.9) * 0.075;
    const driftTheta = Math.cos(time * 0.55 + i * 2.3) * 0.11;

    const yNorm = Math.max(-0.94, Math.min(0.94, baseY + driftY));
    const radiusAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = baseTheta + driftTheta;

    return {
      x: Math.cos(theta) * radiusAtY * sphereRadius,
      y: yNorm * sphereRadius,
      z: Math.sin(theta) * radiusAtY * sphereRadius,
    };
  });

  // Pairwise 3D repulsion so cards never touch or overlap each other
  for (let iter = 0; iter < 4; iter++) {
    for (let a = 0; a < total; a++) {
      for (let b = a + 1; b < total; b++) {
        const dx = pts[b].x - pts[a].x;
        const dy = pts[b].y - pts[a].y;
        const dz = pts[b].z - pts[a].z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;

        if (dist < minDistance) {
          const push = (minDistance - dist) * 0.5;
          const nx = dx / dist;
          const ny = dy / dist;
          const nz = dz / dist;

          pts[a].x -= nx * push;
          pts[a].y -= ny * push;
          pts[a].z -= nz * push;

          pts[b].x += nx * push;
          pts[b].y += ny * push;
          pts[b].z += nz * push;

          // Project back onto the sphere surface
          const lenA = Math.hypot(pts[a].x, pts[a].y, pts[a].z) || 1;
          pts[a].x = (pts[a].x / lenA) * sphereRadius;
          pts[a].y = (pts[a].y / lenA) * sphereRadius;
          pts[a].z = (pts[a].z / lenA) * sphereRadius;

          const lenB = Math.hypot(pts[b].x, pts[b].y, pts[b].z) || 1;
          pts[b].x = (pts[b].x / lenB) * sphereRadius;
          pts[b].y = (pts[b].y / lenB) * sphereRadius;
          pts[b].z = (pts[b].z / lenB) * sphereRadius;
        }
      }
    }
  }

  return pts.map((p) => {
    const yNorm = Math.max(-1, Math.min(1, p.y / sphereRadius));
    return {
      x: p.x,
      y: p.y,
      z: p.z,
      yaw: (Math.atan2(p.x, p.z) * 180) / Math.PI,
      pitch: (-Math.asin(yNorm) * 180) / Math.PI,
    };
  });
}

function normalizeAngle(deg: number): number {
  return (((deg % 360) + 540) % 360) - 180;
}

export default function TechStackSphere() {
  const [mode, setMode] = useState<SphereMode>("sphere");
  const [isMorphing, setIsMorphing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [cardOrder, setCardOrder] = useState<number[]>(() =>
    Array.from({ length: techCards.length }, (_, idx) => idx)
  );
  const [rotation, setRotation] = useState({ x: -12, y: 0, arc: 0, time: 0 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0.22 });
  // Remembers the user's last drag direction (+1 or -1) so it keeps spinning in that direction
  const directionRef = useRef({ x: 0, y: 1 });
  const morphTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Shuffle sphere slots & detect mobile viewport on client mount after hydration
    const updateSize = () => setIsMobile(window.innerWidth < 640);
    const frameId = requestAnimationFrame(() => {
      setCardOrder(shuffleOrder(techCards.length));
      updateSize();
    });
    window.addEventListener("resize", updateSize);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const handleModeChange = (nextMode: SphereMode) => {
    if (nextMode === mode) return;
    setIsMorphing(true);
    if (nextMode === "sphere") {
      setCardOrder(shuffleOrder(techCards.length));
    }
    setMode(nextMode);
    if (morphTimerRef.current) window.clearTimeout(morphTimerRef.current);
    morphTimerRef.current = window.setTimeout(() => {
      setIsMorphing(false);
    }, 1300);
  };

  useEffect(() => {
    let rafId = 0;

    const animate = () => {
      if (!isDraggingRef.current) {
        const targetVy = directionRef.current.y * 0.22;
        const targetVx = directionRef.current.x * 0.14;

        velocityRef.current.y = velocityRef.current.y * 0.95 + targetVy * 0.05;
        velocityRef.current.x = velocityRef.current.x * 0.95 + targetVx * 0.05;

        setRotation((prev) => ({
          x: normalizeAngle(prev.x + velocityRef.current.x),
          y: normalizeAngle(prev.y + velocityRef.current.y),
          arc: prev.arc + velocityRef.current.y * 0.65,
          time: prev.time + 0.016,
        }));
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      if (morphTimerRef.current) window.clearTimeout(morphTimerRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    if (Math.abs(dx) > 0.5) {
      directionRef.current.y = dx > 0 ? 1 : -1;
    }
    if (Math.abs(dy) > 1.2) {
      directionRef.current.x = dy > 0 ? -1 : 1;
    } else if (Math.abs(dx) > Math.abs(dy) * 2) {
      directionRef.current.x = 0;
    }

    velocityRef.current = {
      x: Math.max(-2.5, Math.min(2.5, -dy * 0.14)),
      y: Math.max(-3.2, Math.min(3.2, dx * 0.28)),
    };

    setRotation((prev) => ({
      ...prev,
      x: normalizeAngle(prev.x - dy * 0.28),
      y: normalizeAngle(prev.y + dx * 0.38),
      arc: prev.arc + dx * 0.26,
    }));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const total = techCards.length;
  const sphereRadius = isMobile ? 145 : 245;
  const minDistance = isMobile ? 102 : 160;
  const spherePositions = computeSpherePositions(
    cardOrder,
    rotation.time,
    sphereRadius,
    minDistance
  );

  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden border-b border-white/10 bg-[#141517] pt-20 pb-0 text-[#F6F5F0] md:pt-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div>
            <p className="font-mono text-xs font-medium tracking-wide text-[#7CC4A5]">
              Tech Stack &amp; Skills
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Technologies we build &amp; scale with.
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Centered on mobile below heading; right-side vertically centered on desktop */}
      <div className="relative z-20 mx-auto mt-6 flex w-fit flex-row items-center gap-1 rounded-full border border-white/15 bg-[#141517]/85 p-1.5 backdrop-blur-md sm:absolute sm:right-8 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2 sm:flex-col sm:items-stretch sm:rounded-2xl lg:right-12">
        {(
          [
            { id: "sphere", label: "SPHERE" },
            { id: "half-sphere", label: "RING" },
          ] as const
        ).map((opt) => {
          const active = mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleModeChange(opt.id)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider transition-all ${
                active
                  ? "bg-[#F6F5F0] text-[#141517] shadow"
                  : "text-[#A3A6AE] hover:text-[#F6F5F0]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Large 3D Interactive Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mt-4 flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing sm:mt-6 sm:h-[640px]"
        style={{ perspective: "1400px", touchAction: "pan-y" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#0F523A]/25 blur-3xl"
        />

        <motion.div
          animate={
            mode === "sphere"
              ? { rotateX: rotation.x, rotateY: rotation.y }
              : { rotateX: 0, rotateY: 0 }
          }
          transition={
            isMorphing
              ? { duration: 1.25, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {techCards.map((card, i) => {
            const sp = spherePositions[i];

            // Ring bottom-anchored fan arc:
            // Larger radius gives a wide, sweeping ring; cards stay visible up to +-100 deg
            // so they emerge smoothly from below the bottom edge without vanishing mid-air.
            const angleStep = 28;
            const totalSpan = total * angleStep;
            const rawAngle =
              ((i * angleStep + rotation.arc) % totalSpan + totalSpan) % totalSpan;
            const centeredAngle = rawAngle - totalSpan / 2;
            const rad = (centeredAngle * Math.PI) / 180;
            const arcRadius = isMobile ? 250 : 560;
            const pivotY = isMobile ? 235 : 500;
            const arcX = Math.sin(rad) * arcRadius;
            const arcY = pivotY - Math.cos(rad) * arcRadius;
            const isArcActive = Math.abs(centeredAngle) <= 100;

            const target =
              mode === "sphere"
                ? {
                    x: sp.x,
                    y: sp.y,
                    z: sp.z,
                    rotateX: sp.pitch,
                    rotateY: sp.yaw,
                    rotateZ: 0,
                    scale: 1,
                    opacity: 1,
                  }
                : {
                    x: arcX,
                    y: arcY,
                    z: 0,
                    rotateX: 0,
                    rotateY: 0,
                    rotateZ: centeredAngle,
                    scale: 1,
                    opacity: isArcActive ? 1 : 0,
                  };

            return (
              <motion.div
                key={card.name}
                animate={target}
                transformTemplate={(t) =>
                  `translate3d(${t.x ?? 0}, ${t.y ?? 0}, ${t.z ?? 0}) rotateY(${
                    t.rotateY ?? 0
                  }) rotateX(${t.rotateX ?? 0}) rotateZ(${t.rotateZ ?? 0}) scale(${
                    t.scale ?? 1
                  })`
                }
                transition={
                  isMorphing
                    ? { duration: 1.25, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0 }
                }
                className="absolute flex h-24 w-20 flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 p-2 shadow-2xl sm:h-36 sm:w-28 sm:gap-3 sm:p-4"
                style={{
                  backgroundColor: card.bg,
                  color: card.fg,
                  backfaceVisibility: "visible",
                  pointerEvents: mode === "half-sphere" && !isArcActive ? "none" : "auto",
                }}
              >
                <TechLogo icon={card.icon} color={card.fg} />
                <span className="text-center text-xs font-bold tracking-tight sm:text-sm">
                  {card.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
