
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import type {
  CSSProperties,
  PointerEvent,
  ReactNode,
} from "react";

// ============================================
// Types
// ============================================

type ParticleShape =
  | "twinkle"
  | "star"
  | "heart"
  | "snow"
  | "dot"
  | "ring"
  | "diamond"
  | "confetti"
  | "drop"
  | "lantern";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  glow: string;
  shape: ParticleShape;
  driftX: number;
  driftY: number;
  rotation: number;
  duration: number;
}

interface FestivalTheme {
  name: string;
  palette: {
    fill: string;
    glow: string;
  }[];
  shapes: ParticleShape[];
  underline: string;
}

// ============================================
// Configuration
// ============================================

const MAX_PARTICLES = 24;
const AMBIENT_INTERVAL = 650;
const POINTER_THROTTLE = 65;

// ============================================
// Festival Themes
// ============================================

const FESTIVAL_THEMES: Record<string, FestivalTheme> = {
  // December — Christmas
  christmas: {
    name: "christmas",
    palette: [
      { fill: "#D94F5C", glow: "#FFB8BF" },
      { fill: "#75A88B", glow: "#C5E8D2" },
      { fill: "#E7EEF4", glow: "#FFFFFF" },
      { fill: "#D9C18B", glow: "#FFF0C2" },
      { fill: "#AFC9DF", glow: "#E5F3FF" },
    ],
    shapes: ["snow", "twinkle", "star", "dot", "diamond"],
    underline: "#D9C18B",
  },

  // January 1–15 — New Year
  newyear: {
    name: "newyear",
    palette: [
      { fill: "#FFD166", glow: "#FFF0A8" },
      { fill: "#F4A261", glow: "#FFD1A1" },
      { fill: "#F8F4E9", glow: "#FFFFFF" },
      { fill: "#E5B9D4", glow: "#FFE0F1" },
      { fill: "#A9C5E8", glow: "#DCEBFF" },
    ],
    shapes: ["twinkle", "star", "confetti", "ring", "dot"],
    underline: "#DDAF52",
  },

  // February — Valentine's
  valentine: {
    name: "valentine",
    palette: [
      { fill: "#F16B91", glow: "#FFC1D5" },
      { fill: "#FFB6C8", glow: "#FFE1EA" },
      { fill: "#D98BA8", glow: "#F8C5D8" },
      { fill: "#F5D5A8", glow: "#FFF0D3" },
      { fill: "#FFF0F3", glow: "#FFFFFF" },
    ],
    shapes: ["heart", "twinkle", "star", "dot", "confetti"],
    underline: "#F16B91",
  },

  // April — Songkran
  songkran: {
    name: "songkran",
    palette: [
      { fill: "#32BFD0", glow: "#A6F2F5" },
      { fill: "#72D8E7", glow: "#D5FAFF" },
      { fill: "#A5DDF0", glow: "#E8F8FF" },
      { fill: "#F5FCFF", glow: "#FFFFFF" },
      { fill: "#78C8B8", glow: "#C5F1E5" },
    ],
    shapes: ["drop", "ring", "dot", "twinkle", "diamond"],
    underline: "#32BFD0",
  },

  // October — Halloween
  halloween: {
    name: "halloween",
    palette: [
      { fill: "#FF9F43", glow: "#FFD19A" },
      { fill: "#A66DD4", glow: "#DFC0FF" },
      { fill: "#7447A8", glow: "#C7A2F0" },
      { fill: "#FFD166", glow: "#FFF0A8" },
      { fill: "#F2B5C4", glow: "#FFE0EA" },
    ],
    shapes: ["twinkle", "star", "diamond", "ring", "confetti"],
    underline: "#A66DD4",
  },

  // November — Loy Krathong
  loykrathong: {
    name: "loykrathong",
    palette: [
      { fill: "#FFB703", glow: "#FFE08A" },
      { fill: "#F5D68C", glow: "#FFF0C4" },
      { fill: "#FB8500", glow: "#FFD09A" },
      { fill: "#FFE9B8", glow: "#FFFFFF" },
      { fill: "#D99B56", glow: "#FFE0AF" },
    ],
    shapes: ["lantern", "twinkle", "star", "dot", "ring"],
    underline: "#E8A83E",
  },

  // Other months
  default: {
    name: "default",
    palette: [
      { fill: "#D4BE98", glow: "#F7E6C5" },
      { fill: "#8EA8C3", glow: "#D8E8FF" },
      { fill: "#E7B8C9", glow: "#FFE0EB" },
      { fill: "#B8A2D3", glow: "#E8D8FF" },
      { fill: "#F6E7C1", glow: "#FFF5DC" },
    ],
    shapes: ["twinkle", "star", "dot", "diamond", "confetti"],
    underline: "#8EA8C3",
  },
};

// ============================================
// Festival Theme Resolver
// ============================================

function getFestivalTheme(): FestivalTheme {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  if (month === 12) return FESTIVAL_THEMES.christmas;

  if (month === 1 && day <= 15) {
    return FESTIVAL_THEMES.newyear;
  }

  if (month === 2) return FESTIVAL_THEMES.valentine;
  if (month === 4) return FESTIVAL_THEMES.songkran;
  if (month === 10) return FESTIVAL_THEMES.halloween;
  if (month === 11) return FESTIVAL_THEMES.loykrathong;

  return FESTIVAL_THEMES.default;
}

// ============================================
// SVG Particle Shapes
// ============================================

function ParticleShape({
  shape,
}: {
  shape: ParticleShape;
}) {
  switch (shape) {
    case "heart":
      return (
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      );

    case "snow":
      return (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
          <path d="M9 5l3 3 3-3M9 19l3-3 3 3M5 9l3 3-3 3M19 9l-3 3 3 3" />
        </g>
      );

    case "dot":
      return <circle cx="12" cy="12" r="5" />;

    case "ring":
      return (
        <circle
          cx="12"
          cy="12"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      );

    case "twinkle":
      return (
        <path d="M12 0C13.5 8.5 15.5 10.5 24 12C15.5 13.5 13.5 15.5 12 24C10.5 15.5 8.5 13.5 0 12C8.5 10.5 10.5 8.5 12 0Z" />
      );

    case "diamond":
      return <path d="M12 1L22 12L12 23L2 12Z" />;

    case "confetti":
      return (
        <rect
          x="8"
          y="4"
          width="8"
          height="16"
          rx="2"
          transform="rotate(30 12 12)"
        />
      );

    case "drop":
      return (
        <path d="M12 2C12 2 4 11 4 16a8 8 0 0016 0c0-5-8-14-8-14z" />
      );

    case "lantern":
      return (
        <g
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M8 5h8l2 3v9l-6 4-6-4V8z" />
          <path d="M8 5l4-3 4 3M6 8h12M8 17h8" fill="none" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        </g>
      );

    case "star":
    default:
      return (
        <path d="M12 1.5l2.8 7.7 7.7 2.8-7.7 2.8-2.8 7.7-2.8-7.7-7.7-2.8 7.7-2.8L12 1.5z" />
      );
  }
}

// ============================================
// Main Component
// ============================================

export default function WandSparkleLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [theme, setTheme] = useState<FestivalTheme>(
    FESTIVAL_THEMES.default
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLAnchorElement>(null);
  const lastSpawnRef = useRef(0);
  const idCounterRef = useRef(0);

  const timersRef = useRef(
    new Map<number, ReturnType<typeof setTimeout>>()
  );

  // ============================================
  // Initialize Theme
  // ============================================

  useEffect(() => {
    setTheme(getFestivalTheme());
  }, []);

  // ============================================
  // Reduced Motion
  // ============================================

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  // ============================================
  // Remove Particle
  // ============================================

  const removeParticle = useCallback((id: number) => {
    const timer = timersRef.current.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setParticles((prev) =>
      prev.filter((particle) => particle.id !== id)
    );
  }, []);

  // ============================================
  // Create Particle
  // ============================================

  const createParticle = useCallback(
    (x: number, y: number, isAmbient = false) => {
      if (reducedMotion) return;

      // Keep the DOM and active timers under control.
      if (timersRef.current.size >= MAX_PARTICLES) {
        const oldestId = timersRef.current.keys().next().value;

        if (oldestId !== undefined) {
          removeParticle(oldestId);
        }
      }

      const palette =
        theme.palette[
          Math.floor(Math.random() * theme.palette.length)
        ];

      const shape =
        theme.shapes[
          Math.floor(Math.random() * theme.shapes.length)
        ];

      const id = idCounterRef.current++;

      const duration = isAmbient
        ? Math.random() * 1000 + 2200
        : Math.random() * 600 + 1300;

      const size =
        shape === "dot" || shape === "ring"
          ? Math.random() * 3 + 3
          : Math.random() * 7 + 6;

      const particle: Particle = {
        id,
        x,
        y,
        size,
        color: palette.fill,
        glow: palette.glow,
        shape,
        driftX: Math.random() * 16 - 8,
        // ให้ร่วงลงเบาๆ ทางเดียวกันหมดทั้ง ambient และ hover
        driftY: isAmbient
          ? Math.random() * 18 + 14
          : Math.random() * 24 + 16,
        rotation: Math.random() * 45 - 22.5,
        duration,
      };

      setParticles((prev) => [...prev, particle]);

      const timer = setTimeout(() => {
        timersRef.current.delete(id);

        setParticles((prev) =>
          prev.filter((item) => item.id !== id)
        );
      }, duration);

      timersRef.current.set(id, timer);
    },
    [theme, reducedMotion, removeParticle]
  );

  // ============================================
  // Ambient Particles
  // ============================================

  useEffect(() => {
    if (reducedMotion) return;

    const interval = setInterval(() => {
      const element = containerRef.current;

      if (!element) return;

      const width = element.offsetWidth;
      const height = element.offsetHeight;

      if (!width || !height) return;

      createParticle(
        Math.random() * width,
        Math.random() * height,
        true
      );
    }, AMBIENT_INTERVAL);

    return () => clearInterval(interval);
  }, [createParticle, reducedMotion]);

  // ============================================
  // Clear Particles on Reduced Motion
  // ============================================

  useEffect(() => {
    if (!reducedMotion) return;

    timersRef.current.forEach((timer) => {
      clearTimeout(timer);
    });

    timersRef.current.clear();
    setParticles([]);
  }, [reducedMotion]);

  // ============================================
  // Cleanup on Unmount
  // ============================================

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => {
        clearTimeout(timer);
      });

      timersRef.current.clear();
    };
  }, []);

  // ============================================
  // Pointer Interaction
  // ============================================

  const spawnSparkle = useCallback(
    (e: PointerEvent<HTMLAnchorElement>) => {
      // Mouse and pen only.
      // Avoid generating particles during touch scrolling.
      if (e.pointerType === "touch" || reducedMotion) return;

      const now = performance.now();

      if (now - lastSpawnRef.current < POINTER_THROTTLE) {
        return;
      }

      lastSpawnRef.current = now;

      const rect = e.currentTarget.getBoundingClientRect();

      const x =
        e.clientX -
        rect.left +
        (Math.random() * 14 - 7);

      const y =
        e.clientY -
        rect.top +
        (Math.random() * 12 - 6);

      createParticle(x, y, false);
    },
    [createParticle, reducedMotion]
  );

  // ============================================
  // Render
  // ============================================

  return (
    <Link
      ref={containerRef}
      href={href}
      onPointerMove={spawnSparkle}
      onPointerEnter={spawnSparkle}
      className={`wand-sparkle-link group relative isolate inline-block cursor-pointer ${className}`}
    >
      {/* Particle Layer */}
      <span
        className="pointer-events-none absolute inset-0 overflow-visible"
        aria-hidden="true"
      >
        {particles.map((particle) => {
          const particleStyle = {
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            color: particle.color,
            filter: `
              drop-shadow(0 0 3px ${particle.glow})
              drop-shadow(0 0 7px ${particle.glow})
            `,
            "--drift-x": `${particle.driftX}px`,
            "--drift-y": `${particle.driftY}px`,
            "--rotation": `${particle.rotation}deg`,
            "--particle-duration": `${particle.duration}ms`,
          } as CSSProperties;

          return (
            <svg
              key={particle.id}
              viewBox="0 0 24 24"
              fill={
                ["ring", "snow", "lantern"].includes(particle.shape)
                  ? "none"
                  : "currentColor"
              }
              style={particleStyle}
              className="wand-particle pointer-events-none absolute"
            >
              <ParticleShape shape={particle.shape} />
            </svg>
          );
        })}
      </span>

      {/* Text Layer */}
      <span className="relative z-10 inline-block">
        {children}

        {/* Seasonal Underline */}
        <span
          style={{ backgroundColor: theme.underline }}
          className="wand-underline absolute -bottom-0.5 left-0 h-px w-0 opacity-70 transition-all duration-300 ease-out group-hover:w-full group-hover:opacity-100"
        />
      </span>
    </Link>
  );
}
