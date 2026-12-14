"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Button } from "./Button";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  backgroundImage: string;
  primaryCta?: { label: string; onClick?: () => void };
  secondaryCta?: { label: string; onClick?: () => void };
  stats?: { value: string; label: string }[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.1,
      duration: 0.8,
      ease: [0.32, 0.72, 0, 1] as const,
    },
  }),
};

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  primaryCta,
  secondaryCta,
  stats,
}) => {
  return (
    <section className="relative h-[92svh] min-h-[600px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#00181d]/95 via-[#012b34]/60 to-[#00181d]/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(136,202,78,0.15),transparent_50%)]" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-end pb-24 lg:pb-32">
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full glass-dark text-white/90 text-xs font-medium tracking-wide uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-lime-500)] animate-pulse" />
              {eyebrow}
            </motion.div>
          )}

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-white font-black tracking-tight text-[42px] leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {subtitle}
            </motion.p>
          )}

          {(primaryCta || secondaryCta) && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              {primaryCta && (
                <Button
                  text={
                    <span className="flex items-center gap-2">
                      {primaryCta.label}
                      <FaArrowRight className="text-sm" />
                    </span>
                  }
                  variant="primary"
                  size="lg"
                  onClick={primaryCta.onClick}
                />
              )}
              {secondaryCta && (
                <Button
                  text={secondaryCta.label}
                  variant="ghost"
                  size="lg"
                  className="!text-white border border-white/20 hover:!bg-white/10"
                  onClick={secondaryCta.onClick}
                />
              )}
            </motion.div>
          )}
        </div>
      </div>

      {stats && stats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="absolute bottom-8 right-5 sm:right-8 lg:right-12 z-10 hidden md:flex gap-3"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="glass-dark rounded-[18px] px-4 py-3 min-w-[120px]"
            >
              <p className="text-[var(--color-lime-300)] text-xl font-black leading-none">
                {s.value}
              </p>
              <p className="text-white/70 text-[11px] uppercase tracking-wider mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 text-[10px] tracking-[0.2em] uppercase"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-6 bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
};
