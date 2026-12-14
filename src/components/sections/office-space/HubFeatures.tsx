"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { FaCar, FaPlug, FaWifi } from "react-icons/fa";
import { IconType } from "react-icons";

const EASE = [0.22, 1, 0.36, 1] as const;

const FEATURES: { id: number; icon: IconType; title: string; desc: string }[] =
  [
    {
      id: 1,
      icon: FaWifi,
      title: "Fast Internet",
      desc: "High-speed, reliable internet access built for remote work, communication, and digital operations.",
    },
    {
      id: 2,
      icon: FaPlug,
      title: "24/7 Power Supply",
      desc: "Continuous, reliable electricity around the clock, so your work is never interrupted.",
    },
    {
      id: 3,
      icon: FaCar,
      title: "Secure Car Park",
      desc: "Dedicated, safe area for vehicle parking — convenience for members and visitors alike.",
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
  hidden: { opacity: 0, rotateX: -35, y: 50, transformOrigin: "50% 100%" },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformOrigin: "50% 100%",
    transition: { duration: 1, ease: EASE },
  },
};

export const HubFeatures: React.FC = () => {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[var(--color-brand-900)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-lime-500)]" />

      <div className="relative mx-auto max-w-7xl">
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
            className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-lime-500)]"
          >
            <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
            Hub Features
          </motion.p>

          <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden py-[0.08em]">
              <motion.span variants={rise} className="inline-block">
                Everything you need to
              </motion.span>
            </span>
            <span className="block overflow-hidden py-[0.08em]">
              <motion.span variants={rise} className="relative inline-block">
                <span className="text-[var(--color-lime-500)]">
                  do your best work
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
                  className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-lime-500)]/70"
                />
              </motion.span>
            </span>
          </h2>

          <motion.p
            variants={fade}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Purpose-built infrastructure so you can focus on what matters.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stack}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-8 md:grid-cols-3 lg:mt-20"
          style={{ perspective: 1400 }}
        >
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.id}
                variants={hinge}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative min-w-0 overflow-hidden rounded-[28px] border border-white/10 bg-[var(--color-brand-700)] p-7 sm:p-8"
                style={{
                  boxShadow:
                    "0 8px 0 -1px color-mix(in srgb, var(--color-brand-700) 50%, black), 0 30px 36px -20px rgba(0,0,0,0.6)",
                }}
              >
                {/* Outlined index number */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-4 select-none text-[7rem] font-black leading-none text-transparent"
                  style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.12)" }}
                >
                  0{f.id}
                </span>

                {/* Raised lime badge */}
                <span
                  className="relative grid h-16 w-16 place-items-center rounded-full bg-[var(--color-lime-500)] text-2xl text-[var(--color-brand-900)] transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    boxShadow:
                      "0 5px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                  }}
                >
                  <Icon />
                </span>

                <h4 className="relative mt-8 break-words text-xl font-black tracking-tight text-white sm:text-2xl">
                  {f.title}
                </h4>
                <div className="relative mt-4 h-[3px] w-10 rounded-full bg-[var(--color-lime-500)] transition-all duration-500 group-hover:w-20" />
                <p className="relative mt-4 text-[15px] leading-relaxed text-white/70">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
