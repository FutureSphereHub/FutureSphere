"use client";

import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaUser } from "react-icons/fa";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
  Variants,
} from "framer-motion";
import { Carousel } from "../Carousel";

const EASE = [0.22, 1, 0.36, 1] as const;

const EVENTS = [
  {
    id: 1,
    title: "DigiGrow — AI & Digital Skills for Small Businesses",
    desc: "A hands-on event designed to empower entrepreneurs and small business owners with the latest tools and strategies in artificial intelligence and digital technology. Learn practical skills to optimize operations, improve marketing, and leverage AI-driven solutions to grow efficiently.",
    address: "Virtual",
    date: "27th January, 2026",
    duration: "4 weeks",
    ageRange: "25 – 80 years",
    cta: "Enroll Now",
    img: "/images/digiGrowAi.webp",
    tag: "Workshop",
  },
  {
    id: 2,
    title: "International Women's Day 2026",
    desc: "A powerful celebration of women, purpose, and impact. Themed “Give to Gain,” focused on empowerment, generosity, leadership, and growth — reminding us that when women give their time, skills, and support, everyone rises.",
    address: "Virtual",
    date: "8th March, 2026",
    duration: "One Day Event",
    ageRange: "All Women & Allies",
    cta: "Register Now",
    img: "/images/iwd.webp",
    tag: "Celebration",
  },
  {
    id: 3,
    title: "Tech Bootcamp",
    desc: "An intensive, hands-on technology bootcamp designed for kids and teens to learn practical digital skills. Participants explore coding, problem-solving, and basic tech concepts in a fun, supportive environment that builds creativity, confidence, and future-ready skills.",
    address: "FutureSphere Hub",
    date: "18th January, 2026",
    duration: "3 Months",
    ageRange: "10 – 95 Years",
    cta: "Register Now",
    img: "/images/event1.webp",
    tag: "Bootcamp",
  },
];

/* ---------- Horizontal overlay deck ---------- */

const DIR = -1; // -1: cards arrive from the left and travel right. Use 1 to arrive from the right.
const NAV_H = 88; // your navbar height in px
const SCROLL_PER_CARD = 90; // svh of scrolling per event
const HOLD = 35; // svh where the last card rests before the page continues

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const DeckCard: React.FC<{
  index: number;
  t: MotionValue<number>;
  children: React.ReactNode;
}> = ({ index, t, children }) => {
  // 0 = off-screen, 1 = in place (the first card is always in place)
  const enter = useTransform(t, (v) =>
    index === 0 ? 1 : clamp(v - (index - 1), 0, 1),
  );
  // How far newer cards have pushed this one back
  const depth = useTransform(t, (v) => clamp(v - index, 0, 3));

  const enterX = useTransform(enter, (e) => `${DIR * (1 - e) * 112}%`);
  const stackX = useTransform(depth, (d) => -DIR * d * 26);
  const scale = useTransform(depth, (d) => 1 - d * 0.05);
  const filter = useTransform(depth, (d) => `brightness(${1 - d * 0.12})`);

  return (
    <motion.div
      className="col-start-1 row-start-1 w-full will-change-transform"
      style={{ x: enterX, zIndex: index + 10 }}
    >
      <motion.div
        className="will-change-transform"
        style={{
          x: stackX,
          scale,
          filter,
          transformOrigin: DIR === -1 ? "right center" : "left center",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

const EventDeck: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const n = EVENTS.length;

  const totalTransitions = (n - 1) * SCROLL_PER_CARD;
  const sectionHeight = 100 + totalTransitions + HOLD; // in svh

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // 0 -> (n - 1): how many cards have fully arrived
  const raw = useTransform(
    scrollYProgress,
    [0, totalTransitions / (totalTransitions + HOLD)],
    [0, n - 1],
    { clamp: true },
  );
  const t = useSpring(raw, { stiffness: 140, damping: 28, mass: 0.4 });

  const progressBar = useTransform(t, [0, n - 1], ["0%", "100%"]);

  return (
    <div ref={ref} style={{ height: `${sectionHeight}svh` }}>
      <div
        className="sticky flex flex-col justify-center overflow-x-clip"
        style={{ top: NAV_H, height: `calc(100svh - ${NAV_H}px)` }}
      >
        {/* All cards share one grid cell, so the stage is as tall as the tallest card */}
        <div className="grid px-3 pb-10 pt-2 sm:px-4">
          {EVENTS.map((item, idx) => (
            <DeckCard key={item.id} index={idx} t={t}>
              <EventCard item={item} idx={idx} />
            </DeckCard>
          ))}
        </div>

        {/* Progress rail */}
        <div className="mx-auto mt-2 h-[3px] w-40 overflow-hidden rounded-full bg-[var(--color-ink-100)]">
          <motion.div
            className="h-full rounded-full bg-[var(--color-lime-500)]"
            style={{ width: progressBar }}
          />
        </div>
      </div>
    </div>
  );
};

const EventCard: React.FC<{
  item: (typeof EVENTS)[number];
  idx: number;
}> = ({ item, idx }) => {
  const details = [
    { icon: FaMapMarkerAlt, label: "Location", value: item.address },
    { icon: FaCalendarAlt, label: "Date", value: item.date },
    { icon: FaClock, label: "Duration", value: item.duration },
    { icon: FaUser, label: "Age Range", value: item.ageRange },
  ];

  return (
    <article
      className="grid items-center gap-5 rounded-[28px] border border-[var(--color-ink-100)] bg-white p-4 sm:gap-8 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:rounded-[32px] lg:p-12"
      style={{
        boxShadow:
          "0 10px 0 -2px var(--color-lime-500), 0 18px 0 -6px color-mix(in srgb, var(--color-lime-500) 40%, var(--color-surface)), 0 40px 50px -24px rgba(1,43,52,0.35)",
      }}
    >
      {/* Compact photo for phones and tablets */}
      <div className="relative h-32 overflow-hidden rounded-[18px] sm:h-52 lg:hidden">
        <img
          src={item.img}
          alt={item.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[var(--color-lime-500)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-brand-900)]">
          {item.tag}
        </span>
      </div>

      {/* Text side */}
      <div className="min-w-0">
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold tabular-nums tracking-[0.2em] text-[var(--color-brand-600)]">
            {String(idx + 1).padStart(2, "0")}
            <span className="text-[var(--color-ink-300)]">
              {" "}
              / {String(EVENTS.length).padStart(2, "0")}
            </span>
          </span>
          <span className="h-[2px] w-10 bg-[var(--color-lime-500)]" />
        </div>

        <h3 className="mt-3 break-words text-xl font-black leading-[1.12] tracking-tight text-[var(--color-ink-900)] sm:text-2xl lg:mt-4 lg:text-4xl">
          {item.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-ink-500)] sm:line-clamp-none sm:text-[15px] lg:mt-4 lg:text-base">
          {item.desc}
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-4">
          {details.map(({ icon: Icon, label, value }) => (
            <li
              key={label}
              className="flex min-w-0 items-center gap-2.5 rounded-[14px] border border-[var(--color-ink-100)] bg-[var(--color-surface)] p-2.5 sm:gap-3 sm:rounded-[16px] sm:p-3.5"
              style={{ boxShadow: "0 4px 0 var(--color-ink-100)" }}
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--color-lime-500)] text-[var(--color-brand-900)] sm:h-10 sm:w-10"
                style={{
                  boxShadow:
                    "0 3px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                }}
              >
                <Icon size={12} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--color-ink-300)] sm:text-[10px]">
                  {label}
                </p>
                <p className="break-words text-xs font-bold leading-snug text-[var(--color-ink-700)] sm:text-sm">
                  {value}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="group relative isolate mt-5 flex w-full items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))] px-9 py-3.5 text-base font-semibold tracking-wide text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_-6px_rgba(1,107,131,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(1,107,131,0.85),inset_0_1px_0_rgba(255,255,255,0.5)] sm:mt-9 sm:w-auto sm:min-w-[200px] sm:py-4"
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
          <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
          <span className="relative z-10 inline-flex items-center gap-2.5">
            {item.cta}
          </span>
        </motion.button>
      </div>

      {/* Big tilting photo for desktop */}
      <div className="hidden pb-4 pr-5 lg:block">
        <EventImage
          src={item.img}
          alt={item.title}
          tag={item.tag}
          date={item.date}
        />
      </div>
    </article>
  );
};

/* ---------- Motion ---------- */

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/* Card hinges up from its bottom edge, like the stat tiles */
const hinge: Variants = {
  hidden: { opacity: 0, rotateX: -25, y: 50, transformOrigin: "50% 100%" },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformOrigin: "50% 100%",
    transition: { duration: 1, ease: EASE },
  },
};

/* ---------- Image frame: lime block behind, tilts with the cursor ---------- */

const EventImage: React.FC<{
  src: string;
  alt: string;
  tag: string;
  date: string;
}> = ({ src, alt, tag, date }) => {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 160, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 160, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="min-w-0" style={{ perspective: 1000 }}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* Offset lime block behind the photo */}
        <div
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] bg-[var(--color-lime-500)] sm:translate-x-4 sm:translate-y-4"
          style={{ transform: "translateZ(-20px) translate(14px, 14px)" }}
        />

        {/* Photo */}
        <div className="group relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-[24px] bg-[var(--color-brand-900)]">
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--color-brand-900)]/60 to-transparent" />

          {/* Tag */}
          <span className="absolute left-4 top-4 max-w-[70%] rounded-full bg-[var(--color-lime-500)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-brand-900)]">
            {tag}
          </span>
        </div>

        {/* Date stamp: raised badge, always visible */}
        <div
          className="absolute -bottom-3 left-4 max-w-[80%] rounded-[14px] bg-white px-4 py-2.5 sm:-bottom-4 sm:left-6"
          style={{
            transform: "translateZ(40px)",
            boxShadow:
              "0 5px 0 var(--color-ink-100), 0 16px 24px -10px rgba(0,0,0,0.35)",
          }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-ink-300)]">
            Date
          </p>
          <p className="break-words text-sm font-bold text-[var(--color-brand-600)]">
            {date}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- Section ---------- */

export const Whathappening: React.FC = () => {
  return (
    <section
      id="whats-happening"
      className="relative overflow-x-clip bg-[var(--color-surface)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          variants={stack}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="max-w-3xl"
        >
          <motion.p
            variants={fade}
            className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-brand-600)]"
          >
            <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
            Events
          </motion.p>

          <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-[var(--color-ink-900)] sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden py-[0.08em]">
              <motion.span variants={rise} className="relative inline-block">
                What’s{" "}
                <span className="text-[var(--color-brand-600)]">happening</span>
                <motion.span
                  variants={{
                    hidden: { scaleX: 0 },
                    show: {
                      scaleX: 1,
                      transition: { duration: 0.9, ease: EASE, delay: 0.6 },
                    },
                  }}
                  style={{ originX: 0 }}
                  className="absolute inset-x-0 bottom-0 h-[4px] rounded-full bg-[var(--color-lime-500)]"
                />
              </motion.span>
            </span>
          </h2>

          <motion.p
            variants={fade}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-ink-500)] sm:text-lg"
          >
            Programs, workshops, and celebrations bringing our community
            together.
          </motion.p>
        </motion.div>

        {/* Endless auto-scroll */}
        <motion.div
          variants={hinge}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 lg:mt-20"
          style={{ perspective: 1400 }}
        >
          <div className="mt-14 lg:mt-20">
            <EventDeck />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
