"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Button } from "./Button";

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

export const ComingSoonBlock: React.FC<ComingSoonBlockProps> = ({
  eyebrow,
  title,
  tagline,
  description,
  features,
  accentIcon,
}) => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[var(--color-brand-900)] via-[var(--color-brand-800)] to-[var(--color-brand-600)] flex items-center justify-center px-5 sm:px-8 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(136,202,78,0.18),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(47,177,201,0.18),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute w-[600px] h-[600px] rounded-full border border-white/5"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[var(--color-lime-500)] shadow-[0_0_20px_rgba(136,202,78,0.8)]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
        className="relative z-10 max-w-3xl w-full glass rounded-[32px] p-8 sm:p-12 lg:p-16 text-center shadow-[var(--shadow-float)]"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 mx-auto rounded-[20px] grid place-items-center bg-[var(--color-lime-100)] text-[var(--color-brand-600)] text-2xl"
        >
          {accentIcon}
        </motion.div>

        <p className="mt-6 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase bg-[var(--color-lime-100)] text-[var(--color-brand-600)] border border-[var(--color-lime-300)]/40">
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          {eyebrow}
        </p>

        <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--color-ink-900)] leading-[1.05]">
          {title}
        </h1>

        <p className="mt-4 text-lg font-semibold text-[var(--color-brand-600)]">
          {tagline}
        </p>

        <p className="mt-4 text-[var(--color-ink-500)] leading-relaxed">
          {description}
        </p>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
              whileHover={{ y: -3 }}
              className="rounded-[18px] bg-white border border-[var(--color-ink-100)] p-4 shadow-[var(--shadow-soft)]"
            >
              <div className="w-11 h-11 mx-auto rounded-[12px] grid place-items-center bg-[var(--color-lime-100)] text-[var(--color-brand-600)] text-lg">
                {f.icon}
              </div>
              <p className="mt-3 text-[12px] sm:text-sm font-semibold text-[var(--color-ink-700)] leading-tight">
                {f.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/">
            <Button
              text={
                <span className="flex items-center gap-2">
                  Back to Home <FaArrowRight className="text-xs" />
                </span>
              }
              variant="primary"
              size="lg"
            />
          </Link>
          <Link href="/#contact">
            <Button text="Get Notified" variant="outline" size="lg" />
          </Link>
        </div>

        <p className="mt-8 text-xs uppercase tracking-[0.2em] text-[var(--color-ink-300)]">
          In development · Stay tuned
        </p>
      </motion.div>
    </section>
  );
};
