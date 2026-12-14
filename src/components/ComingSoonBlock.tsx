"use client";

import React from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import Link from "next/link";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Feature {
  icon: React.ReactNode;
  label: string;
}

interface ComingSoonBlockProps {
  eyebrow: string;
  title: React.ReactNode;
  tagline: string;
  description: string;
  features: Feature[];
  accentIcon: React.ReactNode;
}

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

/* Tiles hinge up from their bottom edge, like the stat tiles */
const hinge: Variants = {
  hidden: { opacity: 0, rotateX: -60, y: 30, transformOrigin: "50% 100%" },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformOrigin: "50% 100%",
    transition: { duration: 0.9, ease: EASE },
  },
};

/* ---------- Orbit rings behind the card ---------- */

const Orbit: React.FC<{
  size: string;
  duration: number;
  reverse?: boolean;
  dashed?: boolean;
}> = ({ size, duration, reverse, dashed }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      animate={reduce ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border ${
        dashed
          ? "border-dashed border-[var(--color-lime-500)]/25"
          : "border-white/[0.08]"
      }`}
      style={{ width: size }}
    >
      <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-lime-500)] shadow-[0_0_14px_3px_rgba(136,202,78,0.7)]" />
    </motion.div>
  );
};

/* ---------- Component ---------- */

export const ComingSoonBlock: React.FC<ComingSoonBlockProps> = ({
  eyebrow,
  title,
  tagline,
  description,
  features,
  accentIcon,
}) => {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--color-brand-900)] px-5 py-28 sm:px-8">
      {/* Lime hairline at the top edge */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-lime-500)]" />

      {/* Orbits */}
      <Orbit size="min(1100px, 150vw)" duration={90} dashed reverse />
      <Orbit size="min(760px, 110vw)" duration={60} />

      <div
        className="relative z-10 w-full max-w-3xl"
        style={{ perspective: 1400 }}
      >
        <motion.div
          variants={hinge}
          initial="hidden"
          animate="show"
          className="rounded-[32px] bg-white p-7 text-center sm:p-12 lg:p-14"
          style={{
            boxShadow:
              "0 12px 0 -2px var(--color-lime-500), 0 20px 0 -6px color-mix(in srgb, var(--color-lime-500) 45%, var(--color-brand-900)), 0 50px 60px -24px rgba(0,0,0,0.6)",
          }}
        >
          <motion.div
            variants={stack}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center"
          >
            {/* Accent badge: raised and floating */}
            <motion.div variants={fade}>
              <motion.div
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="grid h-[72px] w-[72px] place-items-center rounded-full bg-[var(--color-lime-500)] text-3xl text-[var(--color-brand-900)]"
                style={{
                  boxShadow:
                    "0 6px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900)), 0 18px 24px -10px rgba(0,0,0,0.4)",
                }}
              >
                {accentIcon}
              </motion.div>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              variants={fade}
              className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-brand-600)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-lime-500)] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-lime-500)]" />
              </span>
              {eyebrow}
            </motion.p>

            {/* Title: rises from behind a mask */}
            <h1 className="mt-5 max-w-full overflow-hidden py-[0.08em] text-4xl font-black leading-[1.05] tracking-tight text-[var(--color-ink-900)] sm:text-5xl lg:text-6xl [&_span]:text-[var(--color-brand-600)]">
              <motion.span
                variants={rise}
                className="block break-words !text-[var(--color-ink-900)]"
              >
                {title}
              </motion.span>
            </h1>

            {/* Tagline with lime rule */}
            <motion.div
              variants={fade}
              className="mt-5 flex items-center gap-4"
            >
              <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
              <p className="text-lg font-bold text-[var(--color-brand-600)]">
                {tagline}
              </p>
              <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
            </motion.div>

            <motion.p
              variants={fade}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-500)]"
            >
              {description}
            </motion.p>

            {/* Features */}
            <div
              className="mt-10 grid w-full grid-cols-3 gap-3 sm:gap-5"
              style={{ perspective: 900 }}
            >
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  variants={hinge}
                  whileHover={{ y: -4 }}
                  className="flex min-w-0 flex-col items-center rounded-[18px] border border-[var(--color-ink-100)] bg-[var(--color-surface)] p-3 sm:p-4"
                  style={{ boxShadow: "0 5px 0 var(--color-ink-100)" }}
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--color-lime-500)] text-base text-[var(--color-brand-900)] sm:h-11 sm:w-11 sm:text-lg"
                    style={{
                      boxShadow:
                        "0 3px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                    }}
                  >
                    {f.icon}
                  </span>
                  <p className="mt-3 w-full break-words text-[11px] font-bold leading-snug text-[var(--color-ink-700)] sm:text-sm">
                    {f.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <motion.div
              variants={fade}
              className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Link
                  href="/"
                  className="group relative isolate flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))] px-9 py-4 text-base font-semibold tracking-wide text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_-6px_rgba(1,107,131,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(1,107,131,0.85),inset_0_1px_0_rgba(255,255,255,0.5)]"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
                  <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
                  <span className="relative z-10 inline-flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime-500)] shadow-[0_0_10px_2px_rgba(136,202,78,0.8)]" />
                    Back to Home
                  </span>
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  href="/#contact"
                  className="group relative isolate flex items-center justify-center overflow-hidden rounded-full border border-[var(--color-brand-600)]/40 px-9 py-4 text-base font-semibold tracking-wide text-[var(--color-brand-600)] transition-colors duration-500 hover:text-[var(--color-brand-900)]"
                >
                  <span className="absolute inset-0 -z-10 translate-y-full rounded-full bg-[var(--color-lime-500)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  Get Notified
                </Link>
              </motion.div>
            </motion.div>

            {/* Status */}
            <motion.div variants={fade} className="mt-10 w-full max-w-xs">
              <div className="h-[6px] w-full overflow-hidden rounded-full bg-[var(--color-ink-100)]">
                <motion.div
                  className="h-full w-1/3 rounded-full bg-[var(--color-lime-500)]"
                  animate={reduce ? undefined : { x: ["-100%", "300%"] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--color-ink-300)]">
                In development · Stay tuned
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
