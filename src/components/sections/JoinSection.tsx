"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

// Change this to wherever "Join for Free" should go (signup page, form, etc.)
const JOIN_HREF = "/contact";

const LINES = [
  { text: "Become part of a", accent: false },
  { text: "vibrant community", accent: true },
  { text: "of builders & founders", accent: false },
];

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

/* Each line rises from behind a mask */
const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const JoinSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Slow parallax on the photo as the section passes through the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="join"
      ref={ref}
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[var(--color-brand-900)] px-5 py-24 sm:px-8 lg:min-h-[80vh] lg:px-12"
    >
      {/* Photo + flat brand overlay (no glow) */}
      <div className="absolute inset-0">
        <motion.img
          src="/images/joinBg.jpg"
          alt=""
          style={reduce ? undefined : { y: bgY }}
          className="h-full w-full scale-[1.18] object-cover object-center"
        />
        <div className="absolute inset-0 bg-[var(--color-brand-900)]/85" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--color-brand-900)] to-transparent" />
      </div>

      {/* Lime hairline at the top edge */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-lime-500)]" />

      <motion.div
        variants={stack}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        {/* Label */}
        <motion.p
          variants={fade}
          className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-lime-500)]"
        >
          <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
          Join the movement
          <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
        </motion.p>

        {/* Headline: masked line-by-line reveal */}
        <h2 className="mt-7 text-[2rem] font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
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
                        transition: { duration: 0.9, ease: EASE, delay: 0.6 },
                      },
                    }}
                    style={{ originX: 0 }}
                    className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-lime-500)]/70"
                  />
                )}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          variants={fade}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
        >
          Join thousands of professionals shaping the future of business in
          Nigeria.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={fade}
          className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          {/* Primary: same premium treatment as the navbar CTA */}
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
          >
            <Link
              href={JOIN_HREF}
              className="group relative isolate flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))] px-9 py-4 text-base font-semibold tracking-wide text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_-6px_rgba(1,107,131,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(1,107,131,0.85),inset_0_1px_0_rgba(255,255,255,0.5)]"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
              <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
              <span className="relative z-10 inline-flex items-center gap-2.5">
                Join for Free
              </span>
            </Link>
          </motion.div>

          {/* Secondary: outline that fills up from the bottom on hover */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document
                .getElementById("choose-path")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative isolate overflow-hidden rounded-full border border-white/30 px-9 py-4 text-base font-semibold tracking-wide text-white transition-colors duration-500 hover:text-[var(--color-brand-900)]"
          >
            <span className="absolute inset-0 -z-10 translate-y-full rounded-full bg-[var(--color-lime-500)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
            Explore Programs
          </motion.button>
        </motion.div>

        {/* Reassurance row (uses your original copy) */}
        <motion.ul
          variants={fade}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-white/70"
        >
          {["Free to join", "Built for growth"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              {t}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
};
