"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaHome } from "react-icons/fa";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[var(--color-brand-900)] via-[var(--color-brand-800)] to-[var(--color-brand-600)] flex items-center justify-center px-5 sm:px-8 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(136,202,78,0.18),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(47,177,201,0.18),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
        className="relative z-10 max-w-xl w-full glass rounded-[32px] p-10 sm:p-14 text-center shadow-[var(--shadow-float)]"
      >
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[110px] sm:text-[140px] font-black leading-none text-gradient-lime tracking-tighter"
        >
          404
        </motion.h1>

        <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[var(--color-ink-900)] tracking-tight">
          Page not found
        </h2>
        <p className="mt-3 text-[var(--color-ink-500)] leading-relaxed">
          Oops — the page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/">
            <Button
              text={
                <span className="flex items-center gap-2">
                  <FaHome className="text-sm" /> Take me home
                </span>
              }
              variant="primary"
              size="lg"
            />
          </Link>
          <Link href="/#contact">
            <Button
              text={
                <span className="flex items-center gap-2">
                  Contact support <FaArrowRight className="text-xs" />
                </span>
              }
              variant="outline"
              size="lg"
            />
          </Link>
        </div>

        <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-300)]">
          Error code · 404
        </p>
      </motion.div>
    </section>
  );
}
