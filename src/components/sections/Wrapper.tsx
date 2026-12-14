"use client";

import React, { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
  Variants,
} from "framer-motion";
import { FaUserGraduate, FaRocket, FaStore, FaBriefcase } from "react-icons/fa";
import { IconType } from "react-icons";

const STATS: {
  id: number;
  value: number;
  suffix: string;
  text: string;
  Icon: IconType;
}[] = [
  {
    id: 1,
    value: 2000,
    suffix: "+",
    text: "Trained professionals",
    Icon: FaUserGraduate,
  },
  {
    id: 2,
    value: 150,
    suffix: "+",
    text: "Startups supported",
    Icon: FaRocket,
  },
  { id: 3, value: 500, suffix: "+", text: "MSMEs digitized", Icon: FaStore },
  {
    id: 4,
    value: 90,
    suffix: "%",
    text: "Job placement rate",
    Icon: FaBriefcase,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const LAYERS = 10; // slices that make up the tile's solid edge

/* ---------- Entrance: panels hinge up from their bottom edge ---------- */

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16 } },
};

const flipUp: Variants = {
  hidden: { opacity: 0, rotateX: -88, y: 70, transformOrigin: "50% 100%" },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformOrigin: "50% 100%",
    transition: { duration: 1.1, ease: EASE },
  },
};

/* ---------- Counts up once, when scrolled into view ---------- */

const CountUp: React.FC<{ value: number; suffix?: string; delay?: number }> = ({
  value,
  suffix = "",
  delay = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const text = useTransform(
    mv,
    (v) => Math.round(v).toLocaleString("en-US") + suffix,
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, {
      duration: 2.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, reduce, value, delay, mv]);

  return <motion.span ref={ref}>{text}</motion.span>;
};

/* ---------- 3D tile ---------- */

const StatTile: React.FC<{ stat: (typeof STATS)[number]; index: number }> = ({
  stat,
  index,
}) => {
  const reduce = useReducedMotion();
  const { Icon } = stat;

  const px = useMotionValue(0); // -0.5 .. 0.5
  const py = useMotionValue(0);
  const hov = useMotionValue(0);

  const sx = useSpring(px, { stiffness: 170, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 170, damping: 18, mass: 0.6 });
  const sh = useSpring(hov, { stiffness: 140, damping: 20 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);

  // Soft brand-lime spotlight that follows the cursor across the face
  const spotlight = useTransform([sx, sy], ([x, y]: number[]) => {
    return `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(136,202,78,0.3), transparent 60%)`;
  });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return; // no tilt on touch
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
    hov.set(1);
  };

  const onLeave = () => {
    px.set(0);
    py.set(0);
    hov.set(0);
  };

  return (
    <motion.div
      variants={flipUp}
      style={{ transformPerspective: 1100 }}
      className="relative h-full min-w-0"
    >
      {/* Floor shadow (stays on the ground while the tile floats) */}
      <div className="pointer-events-none absolute inset-x-6 -bottom-6 h-6 rounded-[50%] bg-black/40 blur-xl" />

      {/* Idle float */}
      <motion.div
        className="h-full"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{
          duration: 5 + index * 0.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Tilt */}
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          whileTap={{ scale: 0.98 }}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            transformPerspective: 900,
          }}
          className="relative h-full"
        >
          {/* Solid edge: stacked slices fade from lime (front) to deep teal (back) */}
          {Array.from({ length: LAYERS }).map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-[22px]"
              style={{
                transform: `translateZ(${-(i + 1) * 3}px)`,
                backgroundColor: `color-mix(in srgb, var(--color-lime-500) ${
                  100 - (i / (LAYERS - 1)) * 60
                }%, var(--color-brand-700))`,
              }}
            />
          ))}

          {/* Face */}
          <div
            className="relative flex h-full flex-col justify-between gap-6 rounded-[22px] bg-white p-5 sm:p-6 lg:p-7"
            style={{
              transformStyle: "preserve-3d",
              boxShadow:
                "inset 0 2px 0 rgba(255,255,255,1), inset 0 -3px 0 rgba(1,107,131,0.08)",
            }}
          >
            {/* Cursor spotlight */}
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-[22px]"
              style={{ backgroundImage: spotlight, opacity: sh, z: 1 }}
            />

            {/* Top row: index + icon badge (nearest layer) */}
            <div
              className="flex items-center justify-between"
              style={{ transform: "translateZ(26px)" }}
            >
              <span className="text-[11px] font-bold tabular-nums tracking-[0.2em] text-[var(--color-ink-300)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--color-lime-500)] text-[var(--color-brand-900)] sm:h-10 sm:w-10"
                style={{
                  boxShadow:
                    "0 4px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                }}
              >
                <Icon className="text-sm sm:text-base" />
              </span>
            </div>

            {/* Number + label. This block is the size container, so type scales to the tile */}
            <div
              className="min-w-0"
              style={{
                containerType: "inline-size",
                transform: "translateZ(34px)",
              }}
            >
              <div
                className="whitespace-nowrap font-black leading-none tracking-tight tabular-nums text-[var(--color-brand-600)]"
                style={{
                  fontSize: "min(24cqw, 4.25rem)",
                  textShadow: "0 2px 0 rgba(1,107,131,0.18)",
                }}
              >
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  delay={0.5 + index * 0.16}
                />
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + index * 0.15,
                  ease: EASE,
                }}
                style={{ originX: 0 }}
                className="mt-3 h-[3px] w-10 rounded-full bg-[var(--color-lime-500)]"
              />

              <p
                className="mt-3 break-words font-semibold leading-snug text-[var(--color-ink-700)]"
                style={{ fontSize: "clamp(0.8rem, 7.5cqw, 1rem)" }}
              >
                {stat.text}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/* ---------- The "sphere": brand-name 3D centrepiece, driven by scroll ---------- */

const R = 96; // sphere radius in the 200x200 viewBox
const C = 100; // centre
const TILT = (22 * Math.PI) / 180; // we look slightly down on the north pole
const rad = (d: number) => (d * Math.PI) / 180;

type Pt = { x: number; y: number; z: number };

// Orthographic projection of a lat/lon point. z > 0 means it faces the viewer.
const project = (lat: number, lon: number): Pt => {
  const cl = Math.cos(lat);
  const x = cl * Math.sin(lon);
  const y = Math.sin(lat);
  const z = cl * Math.cos(lon);
  const y2 = y * Math.cos(TILT) - z * Math.sin(TILT);
  const z2 = y * Math.sin(TILT) + z * Math.cos(TILT);
  return { x: C + R * x, y: C - R * y2, z: z2 };
};

// Draw only the half of a line that faces us (the back half is hidden)
const buildPath = (pts: Pt[]) => {
  let d = "";
  let pen = false;
  for (const p of pts) {
    if (p.z > 0) {
      d += `${pen ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      pen = true;
    } else pen = false;
  }
  return d;
};

const MERIDIAN_LATS = Array.from({ length: 31 }, (_, i) => rad(-90 + i * 6));
const MERIDIAN_OFFSETS = Array.from({ length: 12 }, (_, i) => rad(i * 30));

// Parallels never change as the globe spins, so build them once
const PARALLELS = [-60, -30, 0, 30, 60].map((deg) =>
  buildPath(
    Array.from({ length: 61 }, (_, i) => project(rad(deg), rad(i * 6))),
  ),
);

const Meridian: React.FC<{ offset: number; rot: MotionValue<number> }> = ({
  offset,
  rot,
}) => {
  const d = useTransform(rot, (r) =>
    buildPath(MERIDIAN_LATS.map((lat) => project(lat, offset + r))),
  );
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="rgba(255,255,255,0.3)"
      strokeWidth={0.8}
      strokeLinecap="round"
    />
  );
};

// A glowing lime location pin that rides the surface and hides behind the horizon
const Pin: React.FC<{
  lat: number;
  lon: number;
  rot: MotionValue<number>;
}> = ({ lat, lon, rot }) => {
  const pos = useTransform(rot, (r) => project(rad(lat), rad(lon) + r));
  const cx = useTransform(pos, (p) => p.x);
  const cy = useTransform(pos, (p) => p.y);
  const opacity = useTransform(pos, (p) =>
    p.z > 0 ? Math.min(1, p.z * 3) : 0,
  );
  const r = useTransform(pos, (p) => 1.6 + Math.max(p.z, 0) * 1.4);
  const halo = useTransform(pos, (p) => 4 + Math.max(p.z, 0) * 3);

  return (
    <>
      <motion.circle
        cx={cx}
        cy={cy}
        r={halo}
        fill="var(--color-lime-500)"
        style={{ opacity: useTransform(opacity, (o) => o * 0.25) }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--color-lime-300)"
        style={{ opacity }}
      />
    </>
  );
};
const Sphere: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const reduce = useReducedMotion();

  const spin = useMotionValue(0);
  useEffect(() => {
    if (reduce) return;
    const controls = animate(spin, Math.PI * 2, {
      duration: 60,
      ease: "linear",
      repeat: Infinity,
    });
    return () => controls.stop();
  }, [reduce, spin]);

  const rot = useTransform(
    [spin, progress],
    ([s, p]: number[]) => s + p * Math.PI,
  );

  // Scroll parallax: the sphere drifts and swells slightly as you pass it
  const y = useTransform(progress, [0, 1], [70, -70]);
  const scale = useTransform(progress, [0, 0.5, 1], [0.92, 1, 1.07]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-[-30%] top-1/2 z-0 aspect-square w-[120vw] -translate-y-1/2 md:right-0 md:w-[70vw]"
    >
      <motion.div
        className="h-full w-full"
        style={{
          y,
          scale,
          opacity: 0.55,
          // fade out toward the left so it melts into the background
          WebkitMaskImage:
            "linear-gradient(to left, #000 45%, transparent 100%)",
          maskImage: "linear-gradient(to left, #000 45%, transparent 100%)",
        }}
      >
        {/* Ball body */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 26%, color-mix(in srgb, var(--color-brand-600) 65%, white) 0%, var(--color-brand-600) 32%, var(--color-brand-700) 62%, var(--color-brand-900) 100%)",
          }}
        >
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
            {PARALLELS.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth={0.6}
              />
            ))}
            {MERIDIAN_OFFSETS.map((o) => (
              <Meridian key={o} offset={o} rot={rot} />
            ))}
            <Pin lat={24} lon={20} rot={rot} />
            <Pin lat={-12} lon={115} rot={rot} />
            <Pin lat={40} lon={200} rot={rot} />
            <Pin lat={-30} lon={290} rot={rot} />
          </svg>

          {/* Shadow side */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 30% 26%, transparent 0 36%, color-mix(in srgb, var(--color-brand-900) 45%, transparent) 62%, color-mix(in srgb, var(--color-brand-900) 92%, transparent) 100%)",
            }}
          />

          {/* Lime bounce light (sized for a large sphere) */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow:
                "inset -40px -55px 90px -25px color-mix(in srgb, var(--color-lime-500) 55%, transparent), inset 18px 24px 55px -18px rgba(255,255,255,0.18)",
            }}
          />

          {/* Specular highlight */}
          <div
            className="absolute left-[16%] top-[10%] h-[20%] w-[30%] -rotate-[32deg] rounded-full blur-[24px]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255,255,255,0.75), transparent 70%)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- Section ---------- */
export const Wrapper: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[var(--color-brand-900)] text-white"
    >
      {/* Underlay: sits behind everything */}
      <Sphere progress={scrollYProgress} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-lime-500)]">
            Our Impact
          </p>
          <h2 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Why{" "}
            <span className="text-[var(--color-lime-500)]">FutureSphere</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg">
            We exist to help every business, from startups to family-run MSMEs,
            build capacity, digitize, and scale sustainably.
          </p>
        </motion.div>

        {/* Tiles */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 grid grid-cols-2 items-stretch gap-x-5 gap-y-12 lg:mt-24 lg:grid-cols-4 lg:gap-x-8"
        >
          {STATS.map((s, i) => (
            <StatTile key={s.id} stat={s} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
