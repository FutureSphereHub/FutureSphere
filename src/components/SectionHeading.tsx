"use client";

import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.32, 0.72, 0, 1] as const },
  },
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}) => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={clsx(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <motion.span
          variants={item}
          className={clsx(
            "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase mb-5",
            light
              ? "bg-white/10 text-[var(--color-lime-300)] border border-white/10"
              : "bg-[var(--color-lime-100)] text-[var(--color-brand-600)] border border-[var(--color-lime-300)]/40"
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        variants={item}
        className={clsx(
          "text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]",
          light ? "text-white" : "text-[var(--color-ink-900)]"
        )}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={item}
          className={clsx(
            "mt-5 text-base sm:text-lg leading-relaxed",
            light ? "text-white/75" : "text-[var(--color-ink-500)]"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};
