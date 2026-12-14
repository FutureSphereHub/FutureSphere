"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1] as const;

const BOOK_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSezo2JPLJcRgoGYYB0SEhKmP8SZMWGUG_MwhpkcpG2cdjrU4Q/viewform";

const CATEGORIES = [
  {
    image: "/images/hotdesk.webp",
    title: "Hotdesk · Co-working",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦5,000 / day — ₦55,000 / month",
    popular: false,
  },
  {
    image: "/images/dedicatedDesk.webp",
    title: "Dedicated Desk",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦7,000 / day — ₦65,000 / month",
    popular: true,
  },
  {
    image: "/images/officeOf2.jpg",
    title: "Private Room · 2 Person",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦75,000 / month",
    popular: false,
  },
  {
    image: "/images/office-4.webp",
    title: "Private Room · 4 Person",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦140,000 / month",
    popular: false,
  },
  {
    image: "/images/trainingRoom.webp",
    title: "Training Room",
    desc: ["Projector screen", "Free WiFi", "Steady power", "Security"],
    price: "₦15,000 / hour",
    popular: false,
  },
  {
    image: "/images/conferenceRoom.webp",
    title: "Conference Room",
    desc: ["Projector screen", "Free WiFi", "Steady power", "Security"],
    price: "₦10,000 / hour",
    popular: false,
  },
];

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

export const SpaceCategory: React.FC = () => {
  return (
    <section
      id="spaces"
      className="relative overflow-hidden bg-[var(--color-surface)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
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
            Space Categories
          </motion.p>

          <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-[var(--color-ink-900)] sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden py-[0.08em]">
              <motion.span variants={rise} className="inline-block">
                Pick the space that
              </motion.span>
            </span>
            <span className="block overflow-hidden py-[0.08em]">
              <motion.span variants={rise} className="relative inline-block">
                <span className="text-[var(--color-brand-600)]">
                  fits your work
                </span>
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
            From a single desk to a private office — every space comes fully
            equipped.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stack}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-8"
          style={{ perspective: 1400 }}
        >
          {CATEGORIES.map((cat) => {
            const prices = cat.price.split(" — ");
            return (
              <motion.article
                key={cat.title}
                variants={hinge}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[var(--color-ink-100)] bg-white"
                style={{
                  boxShadow: cat.popular
                    ? "0 10px 0 -2px var(--color-lime-500), 0 18px 0 -6px color-mix(in srgb, var(--color-lime-500) 40%, var(--color-surface)), 0 36px 44px -22px rgba(1,43,52,0.35)"
                    : "0 8px 0 -1px var(--color-ink-100), 0 30px 40px -24px rgba(1,43,52,0.3)",
                }}
              >
                {/* Photo */}
                <div className="relative h-[220px] overflow-hidden bg-[var(--color-brand-900)]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--color-brand-900)]/60 to-transparent" />
                  {cat.popular && (
                    <span
                      className="absolute right-4 top-4 rounded-full bg-[var(--color-lime-500)] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-brand-900)]"
                      style={{
                        boxShadow:
                          "0 3px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                      }}
                    >
                      Most popular
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-7">
                  <h4 className="break-words text-xl font-black leading-snug tracking-tight text-[var(--color-ink-900)]">
                    {cat.title}
                  </h4>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {cat.desc.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-3 text-[14px] text-[var(--color-ink-500)]"
                      >
                        <span
                          className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--color-lime-500)] text-[var(--color-brand-900)]"
                          style={{
                            boxShadow:
                              "0 2px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                          }}
                        >
                          <FaCheck className="text-[8px]" />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  {/* Pricing */}
                  <div
                    className="mt-6 rounded-[16px] border border-[var(--color-ink-100)] bg-[var(--color-surface)] p-4"
                    style={{ boxShadow: "0 4px 0 var(--color-ink-100)" }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-ink-300)]">
                      Pricing
                    </p>
                    <div className="mt-1.5 space-y-0.5">
                      {prices.map((p) => (
                        <p
                          key={p}
                          className="break-words text-base font-black text-[var(--color-brand-600)]"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Premium CTA (no arrow) */}
                  <motion.a
                    href={BOOK_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className="group/btn relative isolate mt-6 flex w-full items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))] px-8 py-3.5 text-base font-semibold tracking-wide text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_-6px_rgba(1,107,131,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(1,107,131,0.85),inset_0_1px_0_rgba(255,255,255,0.5)]"
                  >
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
                    <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover/btn:translate-x-[420%]" />
                    <span className="relative z-10 inline-flex items-center gap-2.5">
                      {/* <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime-500)] shadow-[0_0_10px_2px_rgba(136,202,78,0.8)]" /> */}
                      Book Now
                    </span>
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
