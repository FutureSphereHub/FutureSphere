"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = [
  { text: "Work. Meet.", accent: false },
  { text: "Collaborate.", accent: true },
];

const STATS = [
  { value: "6+", label: "Space types" },
  { value: "24/7", label: "Power" },
  { value: "500+", label: "Members" },
];

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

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

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export const WorkspaceHero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-brand-900)] px-5 pb-16 pt-36 sm:px-8 lg:px-12"
    >
      {/* Photo + flat brand overlay */}
      <div className="absolute inset-0">
        <motion.img
          src="/images/office-space.png"
          alt=""
          style={reduce ? undefined : { y: bgY }}
          className="h-full w-full scale-[1.15] object-cover object-center"
        />
        <div className="absolute inset-0 bg-[var(--color-brand-900)]/85" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--color-brand-900)] to-transparent" />
      </div>

      {/* Lime hairline */}
      {/* <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-lime-500)]" /> */}

      <motion.div
        variants={stack}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-7xl"
      >
        <div className="max-w-3xl">
          <motion.p
            variants={fade}
            className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-lime-500)]"
          >
            <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
            Workspace · Port Harcourt
          </motion.p>

          <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {LINES.map((l) => (
              <span key={l.text} className="block overflow-hidden py-[0.08em]">
                <motion.span variants={rise} className="relative inline-block">
                  <span
                    className={
                      l.accent ? "text-[var(--color-lime-500)]" : undefined
                    }
                  >
                    {l.text}
                  </span>
                  {l.accent && (
                    <motion.span
                      variants={{
                        hidden: { scaleX: 0 },
                        show: {
                          scaleX: 1,
                          transition: { duration: 0.9, ease: EASE, delay: 0.7 },
                        },
                      }}
                      style={{ originX: 0 }}
                      className="absolute inset-x-0 bottom-0 h-[4px] rounded-full bg-[var(--color-lime-500)]/70"
                    />
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={fade}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Discover inspiring coworking and meeting spaces designed for
            founders, creators, and teams shaping the future of business in Port
            Harcourt.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fade}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.button
              type="button"
              onClick={() => scrollTo("spaces")}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group relative isolate flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))] px-9 py-4 text-base font-semibold tracking-wide text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_-6px_rgba(1,107,131,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(1,107,131,0.85),inset_0_1px_0_rgba(255,255,255,0.5)]"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
              <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
              <span className="relative z-10 inline-flex items-center gap-2.5">
                {/* <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime-500)] shadow-[0_0_10px_2px_rgba(136,202,78,0.8)]" /> */}
                Book a Space
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo("features")}
              whileTap={{ scale: 0.97 }}
              className="group relative isolate overflow-hidden rounded-full border border-white/30 px-9 py-4 text-base font-semibold tracking-wide text-white transition-colors duration-500 hover:text-[var(--color-brand-900)]"
            >
              <span className="absolute inset-0 -z-10 translate-y-full rounded-full bg-[var(--color-lime-500)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
              Explore Features
            </motion.button>
          </motion.div>
        </div>

        {/* Stats: raised tiles */}
        <motion.ul
          variants={stack}
          className="mt-16 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5 lg:mt-24"
          style={{ perspective: 900 }}
        >
          {STATS.map((s) => (
            <motion.li
              key={s.label}
              variants={hinge}
              className="min-w-0 rounded-[18px] border border-white/10 bg-[var(--color-brand-700)] p-4 sm:p-5"
              style={{
                boxShadow:
                  "0 6px 0 -1px color-mix(in srgb, var(--color-brand-700) 50%, black), 0 24px 30px -18px rgba(0,0,0,0.6)",
              }}
            >
              <p className="text-2xl font-black leading-none tracking-tight text-[var(--color-lime-500)] sm:text-4xl">
                {s.value}
              </p>
              <div className="mt-3 h-[3px] w-8 rounded-full bg-[var(--color-lime-500)]" />
              <p className="mt-3 break-words text-[11px] font-bold uppercase tracking-[0.15em] text-white/70 sm:text-xs">
                {s.label}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
};
