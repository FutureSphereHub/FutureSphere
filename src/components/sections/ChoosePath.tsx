"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
} from "framer-motion";
import clsx from "clsx";
import { FaArrowRight } from "react-icons/fa";

const CARDS = [
  {
    id: 1,
    img: "/images/digi-skil.webp",
    title: "Digital Skills Training",
    desc: "Build in-demand digital skills through hands-on training programs designed for entrepreneurs, professionals, and young talents.",
    buttonText: "Enroll Now",
    url: "/digital-skill",
    tag: "Skills",
  },
  {
    id: 2,
    img: "/images/incubation.webp",
    title: "Startup Incubation",
    desc: "Get access to mentorship, resources, guidance, and a supportive community to help you validate, build, and grow your startup from concept to market.",
    buttonText: "Enroll Now",
    url: "/startup-incubation",
    tag: "Startup",
  },
  {
    id: 3,
    img: "/images/sme.webp",
    title: "MSME Digitalisation",
    desc: "We help micro, small, and medium enterprises adopt digital tools that streamline operations and increase visibility.",
    buttonText: "Book a Consultation",
    url: "/msme-digital",
    tag: "Business",
  },
  {
    id: 4,
    img: "/images/dedicatedDesk.webp",
    title: "Office Spaces",
    desc: "Access flexible and well-equipped workspaces designed for productivity, collaboration, and innovation.",
    buttonText: "Book Now",
    url: "/office-space",
    tag: "Workspace",
  },
];

const NUM_CARDS = CARDS.length;
const HOLD_VH = 50; // extra scroll where the last card rests before unpinning
const TRANSITIONS_VH = (NUM_CARDS - 1) * 100; // 100vh of scroll per card
const SECTION_VH = 100 + TRANSITIONS_VH + HOLD_VH; // pinned screen + scroll budget

// Fraction of the section's scroll progress used by card transitions
const TRANSITION_END = TRANSITIONS_VH / (TRANSITIONS_VH + HOLD_VH);

export const ChoosePath: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // 0 -> 1 while the section is pinned (start of section hits top -> end hits bottom)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // 0 -> (NUM_CARDS - 1): "how many cards have fully entered"
  const rawT = useTransform(
    scrollYProgress,
    [0, TRANSITION_END],
    [0, NUM_CARDS - 1],
    {
      clamp: true,
    },
  );

  // One light spring for smoothing (replaces per-card springs)
  const t = useSpring(rawT, { stiffness: 140, damping: 28, mass: 0.4 });

  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="choose-path"
      className="relative bg-mesh"
      style={{ height: `${SECTION_VH}vh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(136,202,78,0.12),transparent_55%)]" />

        {/* Header */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-40 text-center w-full px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase bg-[var(--color-lime-100)] text-[var(--color-brand-600)] border border-[var(--color-lime-300)]/40 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            Our Services
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[var(--color-ink-900)]">
            Choose your <span className="text-gradient-brand">path</span>
          </h2>
        </div>

        {/* Card stack */}
        <div className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-8 h-[78svh] mt-24 sm:mt-28 lg:mt-30 flex items-center justify-center">
          {CARDS.map((card, i) => (
            <StackCard key={card.id} card={card} index={i} t={t} />
          ))}
        </div>

        {/* Scroll hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 text-[10px] uppercase tracking-[0.25em] text-[var(--color-ink-300)] pointer-events-none"
        >
          Scroll to explore
        </motion.div>
      </div>
    </section>
  );
};

/* -------- One stacked card (all motion is derived from scroll) -------- */

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const StackCard: React.FC<{
  card: (typeof CARDS)[number];
  index: number;
  t: MotionValue<number>;
}> = ({ card, index, t }) => {
  // Entering: 0 (below screen) -> 1 (in place). First card is always in.
  const enter = useTransform(t, (v) =>
    index === 0 ? 1 : clamp(v - (index - 1), 0, 1),
  );

  // Depth: how far newer cards have pushed this one back (continuous, starts
  // exactly when the next card starts entering)
  const depth = useTransform(t, (v) => clamp(v - index, 0, 3));

  // Outer wrapper: slide in from below (percent of card height)
  const enterY = useTransform(enter, (e) => `${(1 - e) * 115}%`);
  const enterOpacity = useTransform(enter, [0, 0.03], [0, 1]);

  // Inner wrapper: push back (px) + scale, anchored at the top
  const stackY = useTransform(depth, (d) => -d * 28);
  const stackScale = useTransform(depth, (d) => 1 - d * 0.05);
  const stackDim = useTransform(depth, (d) => 1 - d * 0.12);

  return (
    <motion.div
      className="absolute inset-x-0 mx-auto w-full max-w-[1100px] h-full sm:h-[85%] will-change-transform"
      style={{ y: enterY, opacity: enterOpacity, zIndex: index + 10 }}
    >
      <motion.div
        className="w-full h-full origin-top will-change-transform"
        style={{
          y: stackY,
          scale: stackScale,
          filter: useTransform(stackDim, (b) => `brightness(${b})`),
        }}
      >
        <CardBody card={card} />
      </motion.div>
    </motion.div>
  );
};

/* -------- Individual card body -------- */

const CardBody: React.FC<{ card: (typeof CARDS)[number] }> = ({ card }) => {
  return (
    <div
      className={clsx(
        "relative w-full h-full",
        "rounded-[24px] sm:rounded-[32px] overflow-hidden",
        "bg-white border border-[var(--color-ink-100)]",
        "shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]",
        "flex flex-col lg:flex-row",
      )}
    >
      {/* Image: shorter on mobile so the text and button have room */}
      <div className="relative w-full lg:w-1/2 h-[30%] sm:h-[38%] lg:h-full overflow-hidden shrink-0">
        <img
          src={card.img}
          alt={card.title}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Text: tighter padding and type on mobile */}
      <div className="flex-1 min-h-0 p-5 sm:p-10 lg:p-16 flex flex-col justify-center bg-white">
        <div className="mb-3 sm:mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase bg-[var(--color-surface)] text-[var(--color-brand-600)] border border-[var(--color-ink-100)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-lime-500)]" />
            {card.tag}
          </span>
        </div>

        <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--color-ink-900)] leading-[1.1]">
          {card.title}
        </h3>

        <p className="mt-3 sm:mt-6 text-sm sm:text-lg text-[var(--color-ink-500)] leading-relaxed max-w-md line-clamp-4 sm:line-clamp-none">
          {card.desc}
        </p>

        <div className="mt-5 sm:mt-10 shrink-0">
          <Link
            href={card.url}
            className="inline-flex items-center gap-3 bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-sm font-bold transition-all shadow-[0_4px_14px_0_rgba(1,107,131,0.39)] hover:shadow-[0_6px_20px_rgba(1,107,131,0.23)] hover:-translate-y-0.5"
          >
            {card.buttonText}
            <span className="w-6 h-6 rounded-full bg-white/20 grid place-items-center">
              <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};
