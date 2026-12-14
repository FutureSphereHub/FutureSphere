"use client";

import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";
import Link from "next/link";
import { toast } from "react-toastify";

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  { label: "Digital Skills Training", href: "/digital-skill" },
  { label: "Startup Incubation", href: "/startup-incubation" },
  { label: "MSME Digitalisation", href: "/msme-digital" },
  { label: "Office Spaces", href: "/office-space" },
];

const SOCIALS = [
  {
    label: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/share/1LGnnyNW44/?mibextid=wwXIfr",
  },
  { label: "Instagram", icon: FaInstagram, href: "#" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "#" },
];

const CONTACT: {
  label: string;
  values: string[];
  href?: (v: string) => string;
}[] = [
  {
    label: "Visit",
    values: [
      "Futuresphere BIHub, 2nd Floor, Matoris Place,",
      "Chief G U Ake Road, Eliozu,",
      "Port Harcourt 500021",
    ],
  },
  {
    label: "Call",
    values: ["+234 805 514 4776", "+234 706 717 3164"],
    href: (v) => `tel:${v.replace(/\s/g, "")}`,
  },
  {
    label: "Email",
    values: ["help@futuresphere.com", "support@futuresphere.com"],
    href: (v) => `mailto:${v}`,
  },
];

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const hinge: Variants = {
  hidden: { opacity: 0, rotateX: -30, y: 50, transformOrigin: "50% 100%" },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformOrigin: "50% 100%",
    transition: { duration: 1, ease: EASE },
  },
};

const ColumnTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-lime-500)]">
    <span className="h-[2px] w-6 bg-[var(--color-lime-500)]" />
    {children}
  </h4>
);

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("email", email);

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzlv9uvQMIWZYyWX5rDsAezg8H1dxfdP0lu7j-BZTLUXft5LuVoFARcQ-fT1P0n6Ek/exec",
        { method: "POST", body: formData },
      );

      const data = await response.json();
      if (data.result === "success") {
        toast.success("Subscribed successfully!");
        setEmail("");
      } else {
        toast.error("Something went wrong");
      }
    } catch {
      toast.error("Unable to subscribe");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[var(--color-brand-900)] px-5 pt-24 text-white sm:px-8 lg:px-12">
      {/* Lime hairline at the top edge */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-lime-500)]" />

      <div className="relative mx-auto max-w-7xl">
        {/* ---------- Newsletter: raised solid block ---------- */}
        <motion.div
          variants={hinge}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          style={{
            perspective: 1400,
            boxShadow:
              "0 10px 0 -2px color-mix(in srgb, var(--color-brand-700) 50%, black), 0 40px 50px -24px rgba(0,0,0,0.6)",
          }}
          className="grid items-center gap-8 rounded-[28px] border border-white/10 bg-[var(--color-brand-700)] p-7 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12"
        >
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-lime-500)]">
              Newsletter
            </p>
            <h3 className="mt-3 text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl">
              Be the first to know
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/70">
              Events, launches and news from FutureSphere, straight to your
              inbox.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex min-w-0 flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-[var(--color-brand-900)] px-6 py-4 text-[15px] text-white placeholder:text-white/40 transition focus:border-[var(--color-lime-500)] focus:outline-none focus:ring-4 focus:ring-[var(--color-lime-500)]/20"
            />

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? undefined : { y: -2 }}
              whileTap={loading ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group relative isolate flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-lime-500)] px-8 py-4 text-base font-bold tracking-wide text-[var(--color-brand-900)] shadow-[0_6px_0_color-mix(in_srgb,var(--color-lime-500)_55%,var(--color-brand-900)),0_16px_24px_-8px_rgba(0,0,0,0.5)] transition-shadow duration-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
              <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
              <span className="relative z-10 inline-flex items-center gap-2.5">
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-brand-900)]/30 border-t-[var(--color-brand-900)]" />
                    Subscribing
                  </>
                ) : (
                  "Subscribe"
                )}
              </span>
            </motion.button>
          </form>
        </motion.div>

        {/* ---------- Link columns ---------- */}
        <motion.div
          variants={stack}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10"
        >
          {/* Brand */}
          <motion.div variants={fade} className="min-w-0 lg:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/future-sphere-logo.webp"
                alt="FutureSphere"
                className="w-[150px]"
              />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/65">
              Futuresphere Business &amp; Innovation Hub helps individuals,
              startups, and MSMEs gain the skills, tools, and community they
              need to thrive in today&apos;s digital economy.
            </p>

            {/* Raised social keys */}
            <div className="mt-8 flex gap-4">
              {SOCIALS.map(({ icon: Icon, href, label }) => {
                const external = href.startsWith("http");
                return (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    whileHover={{ y: -3 }}
                    whileTap={{ y: 3, boxShadow: "0 0px 0 rgba(0,0,0,0)" }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    className="group grid h-12 w-12 place-items-center rounded-[14px] border border-white/10 bg-[var(--color-brand-700)] text-white transition-colors duration-300 hover:bg-[var(--color-lime-500)] hover:text-[var(--color-brand-900)]"
                    style={{
                      boxShadow:
                        "0 5px 0 color-mix(in srgb, var(--color-brand-700) 50%, black)",
                    }}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={fade} className="min-w-0 lg:col-span-3">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="space-y-4">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group inline-flex items-center gap-0 text-[15px] text-white/70 transition-all duration-300 hover:gap-3 hover:text-white"
                  >
                    <span className="h-1.5 w-0 rounded-full bg-[var(--color-lime-500)] transition-all duration-300 group-hover:w-1.5" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fade} className="min-w-0 lg:col-span-4">
            <ColumnTitle>Contact Us</ColumnTitle>
            <ul className="space-y-5">
              {CONTACT.map((c) => (
                <li key={c.label} className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                    {c.label}
                  </p>
                  <div className="mt-1 space-y-1">
                    {c.values.map((v) =>
                      c.href ? (
                        <a
                          key={v}
                          href={c.href(v)}
                          className="block break-words text-[15px] text-white/80 transition-colors [overflow-wrap:anywhere] hover:text-[var(--color-lime-500)]"
                        >
                          {v}
                        </a>
                      ) : (
                        <p
                          key={v}
                          className="break-words text-[15px] leading-relaxed text-white/80"
                        >
                          {v}
                        </p>
                      ),
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* ---------- Wordmark: outlined, cropped, quiet ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: EASE }}
          aria-hidden
          className="pointer-events-none mt-16 select-none overflow-hidden text-center lg:mt-20"
        >
          <span
            className="block whitespace-nowrap font-black uppercase leading-[0.85] tracking-tight text-transparent"
            style={{
              fontSize: "clamp(2.5rem, 10.5vw, 9rem)",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.14)",
            }}
          >
            FutureSphere
          </span>
        </motion.div>

        {/* ---------- Bottom bar ---------- */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-xs text-white/50 sm:flex-row">
          <p className="text-center sm:text-left">
            &copy; {year ?? 2026} Futuresphere Business &amp; Innovation Hub.
            All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/" className="transition-colors hover:text-white">
              Terms
            </Link>
            <motion.button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-lime-500)] text-[var(--color-brand-900)]"
              style={{
                boxShadow:
                  "0 4px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
              }}
            >
              <FaArrowUp className="text-xs" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};
