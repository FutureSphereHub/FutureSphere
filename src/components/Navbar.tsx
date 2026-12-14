"use client";

import React, { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, Variants } from "framer-motion";
import clsx from "clsx";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Office Space", href: "/office-space" },
  { label: "Digital Skill", href: "/digital-skill" },
  { label: "MSME", href: "/msme-digital" },
  { label: "Startup", href: "/startup-incubation" },
];

const EASE = [0.76, 0, 0.24, 1] as const;

const scrollToJoin = () =>
  document.getElementById("join")?.scrollIntoView({ behavior: "smooth" });

/* -------- Premium CTA (no arrow) -------- */

const PremiumCTA: React.FC<{
  onClick?: () => void;
  size?: "sm" | "lg";
  fullWidth?: boolean;
}> = ({ onClick, size = "sm", fullWidth }) => (
  <motion.button
    type="button"
    onClick={onClick}
    whileHover={{ y: -1 }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 400, damping: 22 }}
    className={clsx(
      "group relative isolate overflow-hidden rounded-full font-semibold tracking-wide text-white",
      "bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))]",
      "ring-1 ring-inset ring-white/20",
      "shadow-[0_8px_24px_-6px_rgba(1,107,131,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]",
      "hover:shadow-[0_12px_32px_-6px_rgba(1,107,131,0.65),inset_0_1px_0_rgba(255,255,255,0.45)]",
      "transition-shadow duration-300",
      size === "sm" ? "px-6 py-2.5 text-sm" : "px-8 py-4 text-base",
      fullWidth && "w-full",
    )}
  >
    {/* Soft top sheen */}
    <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />

    {/* Shine sweep on hover */}
    <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />

    <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
      {/* <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime-500)] shadow-[0_0_10px_2px_rgba(136,202,78,0.8)]" /> */}
      Get Started
    </span>
  </motion.button>
);

/* -------- Mobile menu variants -------- */

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const rowVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease: EASE } },
  exit: { y: "110%", transition: { duration: 0.4, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: 0.7 },
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
};

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll + close on Escape while the menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 py-2 mx-3">
      <nav
        className={clsx(
          "relative z-[60] mx-auto max-w-7xl",
          "flex items-center justify-between gap-4",
          "rounded-[22px] py-2 px-4",
          "glass shadow-[var(--shadow-raised)]",
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <motion.img
            whileHover={{ rotate: -3, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            src="/images/future-sphere-logo.webp"
            className="w-[120px] lg:w-[135px]"
            alt="FutureSphere"
          />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            // Hash links never count as "active" (otherwise About matches every page)
            const isActive = link.href.includes("#")
              ? false
              : link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={clsx(
                    "relative px-4 py-2 rounded-[12px] text-[15px] font-medium",
                    "transition-colors duration-200 focus-ring",
                    isActive
                      ? "text-[var(--color-brand-600)]"
                      : "text-[var(--color-ink-700)] hover:text-[var(--color-brand-600)]",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[var(--color-lime-500)]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <PremiumCTA onClick={scrollToJoin} />
          </div>

          <button
            className="lg:hidden relative w-10 h-10 grid place-items-center rounded-full glass text-[var(--color-brand-600)] overflow-hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="grid place-items-center"
              >
                {open ? <FaTimes size={18} /> : <FaBars size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu: circular reveal from the toggle button */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:hidden fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-white/95 backdrop-blur-2xl"
          >
            {/* Ambient glows */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(136,202,78,0.18),transparent_50%),radial-gradient(circle_at_10%_90%,rgba(1,107,131,0.12),transparent_55%)]" />

            <div className="relative flex flex-1 flex-col px-7 pt-28 pb-8">
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-ink-300)]"
              >
                Navigation
              </motion.p>

              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="flex flex-col"
              >
                {NAV_LINKS.map((link, i) => {
                  const isActive = link.href.includes("#")
                    ? false
                    : link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <li
                      key={link.href}
                      className="overflow-hidden border-b border-[var(--color-ink-100)]"
                    >
                      <motion.div variants={rowVariants}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline gap-4 py-4"
                        >
                          <span className="w-6 text-xs font-semibold tabular-nums text-[var(--color-lime-500)]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={clsx(
                              "text-3xl sm:text-4xl font-black tracking-tight transition-colors duration-300",
                              isActive
                                ? "text-[var(--color-brand-600)]"
                                : "text-[var(--color-ink-900)] group-active:text-[var(--color-brand-600)]",
                            )}
                          >
                            {link.label}
                          </span>
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </motion.ul>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mt-auto pt-10"
              >
                <PremiumCTA
                  size="lg"
                  fullWidth
                  onClick={() => {
                    setOpen(false);
                    setTimeout(scrollToJoin, 450);
                  }}
                />
                <p className="mt-5 text-center text-xs text-[var(--color-ink-300)]">
                  FutureSphere · Build your future
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
