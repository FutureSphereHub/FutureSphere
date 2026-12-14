"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCar, FaPlug, FaWifi } from "react-icons/fa";
import { SectionHeading } from "../../SectionHeading";

const FEATURES = [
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

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.32, 0.72, 0, 1] as const },
  },
};

export const HubFeatures: React.FC = () => {
  return (
    <section
      id="features"
      className="relative bg-mesh py-20 lg:py-28 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Hub Features"
          title={
            <>
              Everything you need to{" "}
              <span className="text-gradient-brand">do your best work</span>
            </>
          }
          subtitle="Purpose-built infrastructure so you can focus on what matters."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-14"
        >
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.id}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative rounded-[28px] bg-[var(--color-surface-raised)] border border-[var(--color-ink-100)] p-8 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-float)] transition-shadow"
              >
                <div className="w-14 h-14 rounded-[18px] grid place-items-center bg-[var(--color-lime-100)] text-[var(--color-brand-600)] text-2xl group-hover:bg-[var(--color-lime-500)] group-hover:text-[var(--color-ink-900)] transition-colors duration-300">
                  <Icon />
                </div>
                <h4 className="mt-6 text-xl font-extrabold text-[var(--color-ink-900)] tracking-tight">
                  {f.title}
                </h4>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-500)]">
                  {f.desc}
                </p>
                <div className="absolute top-4 right-4 text-[10px] font-bold tracking-widest text-[var(--color-ink-300)]">
                  0{f.id}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
